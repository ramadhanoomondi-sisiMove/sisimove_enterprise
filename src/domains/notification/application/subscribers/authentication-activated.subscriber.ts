import { Inject, Injectable, OnModuleInit } from '@nestjs/common';

import { EventBus } from '../../../../infrastructure/events/event-bus';

import type { IdempotencyStore } from '../../../../foundation/events/idempotency.interface';
import type { CommandHandler } from '../../../../foundation/kernel/application/command-handler';

import { NOTIFICATION_TOKENS } from '../notification.tokens';

import { CreateNotificationCommand } from '../commands/create-notification.command';

import { AuthenticationActivatedEvent } from '../../../auth/domain/events';

import type { NotificationAggregate } from '../../domain/aggregates/notification.aggregate';

import type { NotificationPreferenceRepository } from '../../domain/repositories/notification-preference.repository';

import { NotificationMemberPublicId } from '../../domain/value-objects/notification-member-public-id.vo';
import { NotificationType } from '../../domain/value-objects/notification-type.vo';
import { NotificationPriority } from '../../domain/value-objects/notification-priority.vo';
import { NotificationTitle } from '../../domain/value-objects/notification-title.vo';
import { NotificationBody } from '../../domain/value-objects/notification-body.vo';

// =============================================================================
// Constants
// =============================================================================

const CONSUMER_NAME = 'AuthenticationActivatedSubscriber';

const CLAIM_LEASE_DURATION_MS = 120_000;

const WELCOME_NOTIFICATION_KEY_PREFIX = 'WELCOME';

// =============================================================================
// Welcome Notification Content
// =============================================================================

const WELCOME_NOTIFICATION_TITLE = 'Welcome to the SisiMove Community! 🎉';

const WELCOME_NOTIFICATION_BODY = [
  "You're now part of the SisiMove long-distance journey-sharing community!",
  '',
  "We're excited to have you on board. SisiMove brings people together to share journeys, connect with fellow travellers and make long-distance travel easier.",
  '',
  "Let's make every journey safer and more trustworthy.",
  '',
  'Kindly verify your profile by uploading a clear profile photo and your government-issued ID. These are required before you can book a journey.',
  '',
  'Want to publish journeys and travel as a driver? You will also need to submit a valid driving licence for verification.',
  '',
  'Complete your verification and help us build a community where everyone travels with greater confidence.',
  '',
  "Welcome aboard. Let's make the journey better together! 💚",
].join('\n');

// =============================================================================
// Subscriber
// =============================================================================

@Injectable()
export class AuthenticationActivatedSubscriber implements OnModuleInit {
  // ===========================================================================
  // Constructor
  // ===========================================================================

  public constructor(
    private readonly eventBus: EventBus,

    @Inject(NOTIFICATION_TOKENS.COMMAND_HANDLERS.CREATE_NOTIFICATION)
    private readonly createNotificationHandler: CommandHandler<
      CreateNotificationCommand,
      NotificationAggregate
    >,

    @Inject(NOTIFICATION_TOKENS.REPOSITORIES.NOTIFICATION_PREFERENCE)
    private readonly notificationPreferenceRepository: NotificationPreferenceRepository,

    @Inject('IdempotencyStore')
    private readonly idempotencyStore: IdempotencyStore,
  ) {}

  // ===========================================================================
  // Register Subscriber
  // ===========================================================================

  public onModuleInit(): void {
    this.eventBus.subscribe<AuthenticationActivatedEvent>(
      'AuthenticationActivated',
      async (event) => this.handle(event),
    );
  }

  // ===========================================================================
  // Handle Event
  // ===========================================================================

  private async handle(event: AuthenticationActivatedEvent): Promise<void> {
    const eventId = event.metadata.eventId;

    // -------------------------------------------------------------------------
    // 1. Check whether the event has already been processed
    // -------------------------------------------------------------------------

    if (await this.idempotencyStore.exists(CONSUMER_NAME, eventId)) {
      return;
    }

    // -------------------------------------------------------------------------
    // 2. Acquire an exclusive processing claim
    // -------------------------------------------------------------------------

    const claimToken = await this.idempotencyStore.acquireClaim(
      CONSUMER_NAME,
      eventId,
      CLAIM_LEASE_DURATION_MS,
    );

    if (claimToken === null) {
      // acquireClaim() returns null when either:
      // - the event has already been processed; or
      // - another worker owns an unexpired claim.
      //
      // Check again to distinguish successful prior processing from
      // concurrent processing.
      //
      // If another worker owns the claim, throw so the OutboxDispatcher
      // retries this event instead of marking it as successfully published.

      const alreadyProcessed = await this.idempotencyStore.exists(
        CONSUMER_NAME,
        eventId,
      );

      if (alreadyProcessed) {
        return;
      }

      throw new Error(
        `Event "${eventId}" is currently being processed by another worker.`,
      );
    }

    // -------------------------------------------------------------------------
    // 3. Resolve recipient identity
    // -------------------------------------------------------------------------

    const recipientPublicId = NotificationMemberPublicId.create(
      event.identityPublicId,
    );

    // -------------------------------------------------------------------------
    // 4. Check SYSTEM notification preference
    // -------------------------------------------------------------------------
    //
    // - No preference record: SYSTEM notifications are enabled by policy.
    // - Existing preference with SYSTEM enabled: proceed.
    // - Existing preference with SYSTEM disabled: skip notification.
    //
    // -------------------------------------------------------------------------

    const preference =
      await this.notificationPreferenceRepository.findByMemberPublicId(
        recipientPublicId,
      );

    if (preference !== null && !preference.isSystemEnabled()) {
      await this.markProcessed(eventId, claimToken);
      return;
    }

    // -------------------------------------------------------------------------
    // 5. Build welcome notification idempotency key
    // -------------------------------------------------------------------------

    const welcomeNotificationKey = `${WELCOME_NOTIFICATION_KEY_PREFIX}:${event.identityPublicId}`;

    // -------------------------------------------------------------------------
    // 6. Create welcome SYSTEM notification
    // -------------------------------------------------------------------------

    await this.createNotificationHandler.execute(
      new CreateNotificationCommand(
        recipientPublicId,
        NotificationType.create('SYSTEM'),
        NotificationPriority.normal(),
        NotificationTitle.create(WELCOME_NOTIFICATION_TITLE),
        NotificationBody.create(WELCOME_NOTIFICATION_BODY),
        undefined, // referenceType
        undefined, // referencePublicId
        undefined, // eventType
        undefined, // eventPublicId
        event.metadata.correlationId ?? eventId,
        event.metadata.eventTimestamp,
        eventId, // causationId
        welcomeNotificationKey,
      ),
    );

    // -------------------------------------------------------------------------
    // 7. Mark activation event processed
    // -------------------------------------------------------------------------

    await this.markProcessed(eventId, claimToken);
  }

  // ===========================================================================
  // Mark Event Processed
  // ===========================================================================

  private async markProcessed(
    eventId: string,
    claimToken: string,
  ): Promise<void> {
    await this.idempotencyStore.markProcessed(
      CONSUMER_NAME,
      eventId,
      claimToken,
    );
  }
}

// =============================================================================
// Default Export
// =============================================================================

export default AuthenticationActivatedSubscriber;
