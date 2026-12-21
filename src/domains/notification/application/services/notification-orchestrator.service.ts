import { Inject, Injectable } from '@nestjs/common';

import { NOTIFICATION_TOKENS } from '../notification.tokens';

import type { NotificationOrchestrator } from './notification-orchestrator.interface';

import type { CommandHandler } from '../../../../foundation/kernel/application/command-handler';

import { NotificationCreatedEvent } from '../../domain/events';

import type { NotificationAggregate } from '../../domain/aggregates/notification.aggregate';

import { NotificationPublicId } from '../../domain/value-objects/notification-public-id.vo';

import { NotificationMemberPublicId } from '../../domain/value-objects/notification-member-public-id.vo';

import { NotificationChannel } from '../../domain/value-objects/notification-channel.vo';

import { NotificationType } from '../../domain/value-objects/notification-type.vo';

import { CreateNotificationDeliveryCommand } from '../commands/create-notification-delivery.command';

import { SendNotificationCommand } from '../commands/send-notification.command';

import type { NotificationRepository } from '../../domain/repositories/notification.repository';

import type { NotificationPreferenceRepository } from '../../domain/repositories/notification-preference.repository';

// =============================================================================
// Service
// =============================================================================

@Injectable()
export class NotificationOrchestratorService implements NotificationOrchestrator {
  // ===========================================================================
  // Constructor
  // ===========================================================================

  public constructor(
    @Inject(NOTIFICATION_TOKENS.REPOSITORIES.NOTIFICATION)
    private readonly notificationRepository: NotificationRepository,

    @Inject(NOTIFICATION_TOKENS.REPOSITORIES.NOTIFICATION_PREFERENCE)
    private readonly preferenceRepository: NotificationPreferenceRepository,

    @Inject(NOTIFICATION_TOKENS.COMMAND_HANDLERS.CREATE_NOTIFICATION_DELIVERY)
    private readonly createDeliveryHandler: CommandHandler<
      CreateNotificationDeliveryCommand,
      NotificationAggregate
    >,

    @Inject(NOTIFICATION_TOKENS.COMMAND_HANDLERS.SEND_NOTIFICATION)
    private readonly sendNotificationHandler: CommandHandler<
      SendNotificationCommand,
      NotificationAggregate
    >,
  ) {}

  // ===========================================================================
  // Process Notification Created Event
  // ===========================================================================

  public async process(event: NotificationCreatedEvent): Promise<void> {
    // -------------------------------------------------------------------------
    // 1. Load the Notification aggregate
    // -------------------------------------------------------------------------

    const notificationPublicId = new NotificationPublicId(event.publicId);

    const aggregate =
      await this.notificationRepository.findByPublicId(notificationPublicId);

    if (aggregate === null) {
      throw new Error(
        `Notification '${event.publicId}' was not found during orchestration.`,
      );
    }

    // -------------------------------------------------------------------------
    // 2. Verify notification lifecycle
    // -------------------------------------------------------------------------

    if (!aggregate.isPending() || aggregate.isTerminal()) {
      return;
    }

    // -------------------------------------------------------------------------
    // 3. Resolve recipient preference
    // -------------------------------------------------------------------------

    const memberPublicId = NotificationMemberPublicId.create(
      event.recipientPublicId,
    );

    const preference =
      await this.preferenceRepository.findByMemberPublicId(memberPublicId);

    // -------------------------------------------------------------------------
    // 4. Resolve notification category
    // -------------------------------------------------------------------------

    const notificationType = NotificationType.create(event.type);

    // -------------------------------------------------------------------------
    // 5. Evaluate notification preference policy
    // -------------------------------------------------------------------------

    if (
      preference !== null &&
      !this.isPreferenceEnabled(preference, notificationType)
    ) {
      return;
    }

    // -------------------------------------------------------------------------
    // 6. Determine eligible delivery channel
    // -------------------------------------------------------------------------
    //
    // IN_APP is currently the only enabled channel.
    //
    // PUSH, EMAIL and SMS remain disabled until their destination,
    // verification and consent requirements are implemented.
    //
    // -------------------------------------------------------------------------

    const channel = NotificationChannel.create('IN_APP');

    // -------------------------------------------------------------------------
    // 7. Check for an existing delivery
    // -------------------------------------------------------------------------
    //
    // This is an idempotency check.
    //
    // The database uniqueness constraint on (notificationId, channel)
    // remains the authoritative protection against concurrent creation.
    //
    // An existing delivery does NOT mean that the Notification aggregate
    // has completed its PENDING -> SENT lifecycle transition.
    //
    // Therefore, we must not return early here.
    //
    // -------------------------------------------------------------------------

    const existingDelivery = aggregate.deliveries.some(
      (delivery) => delivery.channel.value === channel.value,
    );

    // -------------------------------------------------------------------------
    // 8. Preserve event correlation metadata
    // -------------------------------------------------------------------------

    const correlationId =
      event.metadata.correlationId ?? event.metadata.eventId;

    // -------------------------------------------------------------------------
    // 9. Create delivery when it does not already exist
    // -------------------------------------------------------------------------

    if (!existingDelivery) {
      const createDeliveryCommand = new CreateNotificationDeliveryCommand(
        notificationPublicId,
        channel,
        correlationId,
        undefined,
        event.metadata.causationId,
      );

      await this.createDeliveryHandler.execute(createDeliveryCommand);
    }

    // -------------------------------------------------------------------------
    // 10. Send Notification through its command handler
    // -------------------------------------------------------------------------
    //
    // The Notification lifecycle transition is separate from the creation
    // of its NotificationDelivery child entity.
    //
    // SendNotificationHandler:
    //
    // - reloads the Notification aggregate;
    // - delegates the lifecycle transition to the aggregate;
    // - persists the updated aggregate;
    // - publishes the resulting domain events through the outbox.
    //
    // This operation is also reached when an IN_APP delivery already exists,
    // allowing a retry to complete a previously unfinished send transition.
    //
    // -------------------------------------------------------------------------

    const sendNotificationCommand = new SendNotificationCommand(
      notificationPublicId,
      correlationId,
      undefined,
      event.metadata.eventId,
    );

    await this.sendNotificationHandler.execute(sendNotificationCommand);
  }

  // ===========================================================================
  // Preference Policy
  // ===========================================================================

  private isPreferenceEnabled(
    preference: NonNullable<
      Awaited<
        ReturnType<NotificationPreferenceRepository['findByMemberPublicId']>
      >
    >,
    type: NotificationType,
  ): boolean {
    // -------------------------------------------------------------------------
    // Mandatory notification policy
    // -------------------------------------------------------------------------
    //
    // Security notifications must not be suppressed by ordinary category
    // preferences.
    //
    // Other mandatory transactional notifications should be introduced
    // through an explicit policy when their requirements are established.
    //
    // -------------------------------------------------------------------------

    if (type.isSecurity()) {
      return true;
    }

    // -------------------------------------------------------------------------
    // User-configurable notification categories
    // -------------------------------------------------------------------------

    switch (type.value) {
      case 'JOURNEY':
        return preference.isJourneyEnabled();

      case 'BOOKING':
        return preference.isBookingEnabled();

      case 'PAYMENT':
        return preference.isPaymentEnabled();

      case 'WALLET':
        return preference.isWalletEnabled();

      case 'TRUST':
        return preference.isTrustEnabled();

      case 'VERIFICATION':
        return preference.isVerificationEnabled();

      case 'MESSAGE':
        return preference.isMessageEnabled();

      case 'SUPPORT':
        return preference.isSupportEnabled();

      case 'SECURITY':
        return true;

      case 'OPERATIONS':
        return preference.isOperationsEnabled();

      case 'SYSTEM':
        return preference.isSystemEnabled();

      default:
        throw new Error(
          `Unsupported notification category '${type.toString()}'.`,
        );
    }
  }
}

// =============================================================================
// Default Export
// =============================================================================

export default NotificationOrchestratorService;
