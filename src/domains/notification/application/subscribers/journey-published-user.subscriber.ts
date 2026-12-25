// -----------------------------------------------------------------------------
// Notification — Journey Published User Subscriber
// -----------------------------------------------------------------------------
//
// Application event subscriber responsible for notifying the provider when
// their Journey has been successfully published.
//
// Responsibilities:
// - subscribe to JourneyPublished;
// - enforce event-processing idempotency;
// - resolve the Journey provider as notification recipient;
// - evaluate the provider's Journey notification preference;
// - create a Notification aggregate for the provider;
// - invoke the CreateNotification command handler.
//
// This subscriber does NOT:
// - create NotificationEntity directly;
// - access Prisma;
// - persist Notification aggregates directly;
// - create NotificationDeliveryEntity;
// - send notifications through external providers.
//
// -----------------------------------------------------------------------------

import { Inject, Injectable, OnModuleInit } from '@nestjs/common';

import { EventBus } from '../../../../infrastructure/events/event-bus';

import type { IdempotencyStore } from '../../../../foundation/events';
import type { CommandHandler } from '../../../../foundation/kernel/application/command-handler';

import { JourneyPublishedEvent } from '../../../journey/domain/events';

import { NOTIFICATION_TOKENS } from '../notification.tokens';

import { CreateNotificationCommand } from '../commands/create-notification.command';

import type { NotificationAggregate } from '../../domain/aggregates/notification.aggregate';
import type { NotificationPreferenceRepository } from '../../domain/repositories/notification-preference.repository';

import { NotificationMemberPublicId } from '../../domain/value-objects/notification-member-public-id.vo';
import { NotificationType } from '../../domain/value-objects/notification-type.vo';
import { NotificationPriority } from '../../domain/value-objects/notification-priority.vo';
import { NotificationTitle } from '../../domain/value-objects/notification-title.vo';
import { NotificationBody } from '../../domain/value-objects/notification-body.vo';
import { NotificationReferenceType } from '../../domain/value-objects/notification-reference-type.vo';
import { NotificationReferencePublicId } from '../../domain/value-objects/notification-reference-public-id.vo';
import { NotificationEventType } from '../../domain/value-objects/notification-event-type.vo';
import { NotificationEventPublicId } from '../../domain/value-objects/notification-event-public-id.vo';

// =============================================================================
// Constants
// =============================================================================

const CONSUMER_NAME = 'JourneyPublishedUserSubscriber';

const CLAIM_LEASE_DURATION_MS = 120_000;

const NOTIFICATION_KEY_PREFIX = 'JOURNEY_PUBLISHED_USER';

// =============================================================================
// Notification Content
// =============================================================================

const NOTIFICATION_TITLE = 'Journey Published';

const NOTIFICATION_BODY = (journeyPublicId: string): string =>
  `Your Journey has been successfully published and is now available. Journey reference: ${journeyPublicId}.`;

// =============================================================================
// Subscriber
// =============================================================================

@Injectable()
export class JourneyPublishedUserSubscriber implements OnModuleInit {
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
    this.eventBus.subscribe<JourneyPublishedEvent>(
      'JourneyPublished',
      async (event) => this.handle(event),
    );
  }

  // ===========================================================================
  // Handle Event
  // ===========================================================================

  private async handle(event: JourneyPublishedEvent): Promise<void> {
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
    // 3. Resolve the Journey provider
    // -------------------------------------------------------------------------

    const recipientPublicId = NotificationMemberPublicId.create(
      event.providerPublicId,
    );

    // -------------------------------------------------------------------------
    // 4. Evaluate provider notification preference
    // -------------------------------------------------------------------------

    const preference =
      await this.notificationPreferenceRepository.findByMemberPublicId(
        recipientPublicId,
      );

    if (preference !== null && !preference.isJourneyEnabled()) {
      await this.idempotencyStore.markProcessed(
        CONSUMER_NAME,
        eventId,
        claimToken,
      );

      return;
    }

    // -------------------------------------------------------------------------
    // 5. Build notification idempotency key
    // -------------------------------------------------------------------------

    const notificationKey =
      `${NOTIFICATION_KEY_PREFIX}:` +
      `${event.publicId}:` +
      `${event.providerPublicId}`;

    // -------------------------------------------------------------------------
    // 6. Create notification through the application command handler
    // -------------------------------------------------------------------------

    await this.createNotificationHandler.execute(
      new CreateNotificationCommand(
        recipientPublicId,

        NotificationType.create('JOURNEY'),

        NotificationPriority.normal(),

        NotificationTitle.create(NOTIFICATION_TITLE),

        NotificationBody.create(NOTIFICATION_BODY(event.publicId)),

        NotificationReferenceType.create('Journey'),

        NotificationReferencePublicId.create(event.publicId),

        NotificationEventType.create('JourneyPublished'),

        NotificationEventPublicId.create(eventId),

        // Correlation metadata.
        event.metadata.correlationId ?? eventId,

        // Notification creation timestamp.
        event.metadata.eventTimestamp,

        // Causation metadata.
        event.metadata.causationId,

        // Application-level idempotency key.
        notificationKey,
      ),
    );

    // -------------------------------------------------------------------------
    // 7. Mark event processed after successful notification creation
    // -------------------------------------------------------------------------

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

export default JourneyPublishedUserSubscriber;
