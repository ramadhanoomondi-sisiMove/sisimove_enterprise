// -----------------------------------------------------------------------------
// Notification — Verification Expired User Subscriber
// -----------------------------------------------------------------------------
//
// Application event subscriber responsible for notifying a member when their
// Verification aggregate has expired.
//
// Responsibilities:
//
// - subscribe to VerificationExpired;
// - enforce event-processing idempotency;
// - resolve the affected member;
// - evaluate the member's notification preferences;
// - create a Notification aggregate for the member;
// - invoke the CreateNotification command handler.
//
// This subscriber does NOT:
//
// - expire Verification directly;
// - modify Identity status;
// - suspend or close an Identity;
// - revoke Identity roles;
// - delete verification evidence;
// - create a new verification request;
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

import { NOTIFICATION_TOKENS } from '../notification.tokens';

import { VerificationExpiredEvent } from '../../../identity/domain/events';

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

const CONSUMER_NAME = 'VerificationExpiredUserSubscriber';

const CLAIM_LEASE_DURATION_MS = 120_000;

const NOTIFICATION_KEY_PREFIX = 'VERIFICATION_EXPIRED_USER';

// =============================================================================
// Notification Content
// =============================================================================

const NOTIFICATION_TITLE = 'Verification Expired';

const NOTIFICATION_BODY = (
  verificationPublicId: string,
  verificationLevel: string,
  expiresAt: Date,
): string => {
  const level = verificationLevel.toLowerCase().replace(/_/g, ' ');

  return (
    `Your ${level} verification has expired and is no longer valid. ` +
    `Please review your verification status and submit new evidence if required. ` +
    `Verification reference: ${verificationPublicId}. ` +
    `Expiration date: ${expiresAt.toISOString()}.`
  );
};

// =============================================================================
// Subscriber
// =============================================================================

@Injectable()
export class VerificationExpiredUserSubscriber implements OnModuleInit {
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
    this.eventBus.subscribe<VerificationExpiredEvent>(
      'VerificationExpired',
      async (event) => this.handle(event),
    );
  }

  // ===========================================================================
  // Handle Event
  // ===========================================================================

  private async handle(event: VerificationExpiredEvent): Promise<void> {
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
    // 3. Resolve the affected member
    // -------------------------------------------------------------------------

    const recipientPublicId = NotificationMemberPublicId.create(
      event.identityPublicId.toString(),
    );

    // -------------------------------------------------------------------------
    // 4. Evaluate member notification preference
    // -------------------------------------------------------------------------

    const preference =
      await this.notificationPreferenceRepository.findByMemberPublicId(
        recipientPublicId,
      );

    if (preference !== null && !preference.isVerificationEnabled()) {
      await this.idempotencyStore.markProcessed(
        CONSUMER_NAME,
        eventId,
        claimToken,
      );

      return;
    }

    // -------------------------------------------------------------------------
    // 5. Build recipient-specific notification idempotency key
    // -------------------------------------------------------------------------

    const notificationKey =
      `${NOTIFICATION_KEY_PREFIX}:` +
      `${event.publicId.toString()}:` +
      `${event.identityPublicId.toString()}`;

    // -------------------------------------------------------------------------
    // 6. Create notification through the application command handler
    // -------------------------------------------------------------------------

    await this.createNotificationHandler.execute(
      new CreateNotificationCommand(
        recipientPublicId,

        NotificationType.create('VERIFICATION'),

        NotificationPriority.high(),

        NotificationTitle.create(NOTIFICATION_TITLE),

        NotificationBody.create(
          NOTIFICATION_BODY(
            event.publicId.toString(),
            event.level.toString(),
            event.expiresAt,
          ),
        ),

        NotificationReferenceType.create('VERIFICATION'),

        NotificationReferencePublicId.create(event.publicId.toString()),

        NotificationEventType.create('VerificationExpired'),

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

export default VerificationExpiredUserSubscriber;
