import { Inject, Injectable, OnModuleInit } from '@nestjs/common';

import { EventBus } from '../../../../infrastructure/events/event-bus';

import type { IdempotencyStore } from '../../../../foundation/events';
import type { CommandHandler } from '../../../../foundation/kernel/application/command-handler';

import { NOTIFICATION_TOKENS } from '../notification.tokens';

import { JOURNEY_BOOKING_TOKENS } from '../../../journey-booking/application/journey-booking.tokens';

import type { JourneyBookingRepository } from '../../../journey-booking/domain/repositories/journey-booking.repository';

import { JourneyPublicId } from '../../../journey-booking/domain/value-objects/journey-public-id.vo';

import { JourneyBookingStatus } from '../../../journey-booking/domain/value-objects/journey-booking-status.vo';

import { JourneyCancelledEvent } from '../../../journey/domain/events';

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

const CONSUMER_NAME = 'JourneyCancelledUserSubscriber';

const CLAIM_LEASE_DURATION_MS = 120_000;

const NOTIFICATION_KEY_PREFIX = 'JOURNEY_CANCELLED_USER';

// =============================================================================
// Notification Content
// =============================================================================

const NOTIFICATION_TITLE = 'Journey Cancelled';

const NOTIFICATION_BODY = (
  journeyPublicId: string,
  reason?: string,
): string => {
  const normalizedReason = reason?.trim();

  return normalizedReason
    ? `Your journey ${journeyPublicId} has been cancelled. Reason: ${normalizedReason}`
    : `Your journey ${journeyPublicId} has been cancelled. Please check sisiMove for further information.`;
};

// =============================================================================
// Subscriber
// =============================================================================

@Injectable()
export class JourneyCancelledUserSubscriber implements OnModuleInit {
  public constructor(
    private readonly eventBus: EventBus,

    @Inject(JOURNEY_BOOKING_TOKENS.REPOSITORY)
    private readonly journeyBookingRepository: JourneyBookingRepository,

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
    this.eventBus.subscribe<JourneyCancelledEvent>(
      'JourneyCancelled',
      async (event) => this.handle(event),
    );
  }

  // ===========================================================================
  // Handle Event
  // ===========================================================================

  private async handle(event: JourneyCancelledEvent): Promise<void> {
    const eventId = event.metadata.eventId;

    // -------------------------------------------------------------------------
    // 1. Check event idempotency
    // -------------------------------------------------------------------------

    if (await this.idempotencyStore.exists(CONSUMER_NAME, eventId)) {
      return;
    }

    // -------------------------------------------------------------------------
    // 2. Acquire exclusive processing claim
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
    // 3. Resolve confirmed bookings for the cancelled Journey
    // -------------------------------------------------------------------------

    const journeyPublicId = new JourneyPublicId(event.publicId);

    const confirmedBookings =
      await this.journeyBookingRepository.findJourneyBookingsByJourneyAndStatus(
        journeyPublicId,
        JourneyBookingStatus.confirmed(),
      );

    // -------------------------------------------------------------------------
    // 4. Resolve unique passenger recipients
    // -------------------------------------------------------------------------

    const passengerPublicIds = new Set<string>();

    for (const booking of confirmedBookings) {
      passengerPublicIds.add(booking.passengerPublicId.toString());
    }

    // -------------------------------------------------------------------------
    // 5. Create notification for each eligible passenger
    // -------------------------------------------------------------------------

    for (const passengerPublicId of passengerPublicIds) {
      const recipientPublicId =
        NotificationMemberPublicId.create(passengerPublicId);

      // -----------------------------------------------------------------------
      // 5.1 Evaluate passenger notification preference
      // -----------------------------------------------------------------------

      const preference =
        await this.notificationPreferenceRepository.findByMemberPublicId(
          recipientPublicId,
        );

      if (preference !== null && !preference.isJourneyEnabled()) {
        continue;
      }

      // -----------------------------------------------------------------------
      // 5.2 Build recipient-specific notification idempotency key
      // -----------------------------------------------------------------------

      const notificationKey =
        `${NOTIFICATION_KEY_PREFIX}:` +
        `${event.publicId}:` +
        `${passengerPublicId}`;

      // -----------------------------------------------------------------------
      // 5.3 Create notification
      // -----------------------------------------------------------------------

      await this.createNotificationHandler.execute(
        new CreateNotificationCommand(
          recipientPublicId,

          NotificationType.create('JOURNEY'),

          NotificationPriority.normal(),

          NotificationTitle.create(NOTIFICATION_TITLE),

          NotificationBody.create(
            NOTIFICATION_BODY(event.publicId, event.reason),
          ),

          NotificationReferenceType.create('JOURNEY'),

          NotificationReferencePublicId.create(event.publicId),

          NotificationEventType.create('JourneyCancelled'),

          NotificationEventPublicId.create(eventId),

          event.metadata.correlationId ?? eventId,

          event.metadata.eventTimestamp,

          event.metadata.causationId,

          notificationKey,
        ),
      );
    }

    // -------------------------------------------------------------------------
    // 6. Mark event processed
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

export default JourneyCancelledUserSubscriber;
