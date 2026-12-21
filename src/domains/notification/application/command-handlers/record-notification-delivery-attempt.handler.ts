//
// Notification — Record Delivery Attempt Command Handler
//
// Internal application command handler for recording the start of an
// external Notification Delivery attempt.
//
// Aggregate:
//
// NotificationAggregate
// ├── NotificationEntity
// └── NotificationDeliveryEntity[]
//
// Responsibilities:
//
// - validate the command;
// - load the owning Notification aggregate;
// - locate the delivery child entity by public identity;
// - reject IN_APP delivery attempts;
// - record the attempt through the Notification aggregate;
// - persist the complete Notification aggregate.
//
// This handler does NOT:
//
// - create Notification deliveries;
// - communicate with notification providers;
// - send or deliver notifications;
// - implement retry/backoff policy;
// - access Prisma directly;
// - publish domain events directly;
// - expose a public API operation.
//
// Provider communication belongs to the external delivery workflow.
// The aggregate owns the delivery lifecycle transition.
//
// -----------------------------------------------------------------------------

// -----------------------------------------------------------------------------
// NestJS
// -----------------------------------------------------------------------------

import { Inject, Injectable } from '@nestjs/common';

// -----------------------------------------------------------------------------
// Foundation — Command Handler
// -----------------------------------------------------------------------------

import type { CommandHandler } from '../../../../foundation/kernel/application/command-handler';

// -----------------------------------------------------------------------------
// Notification — Application
// -----------------------------------------------------------------------------

import { NOTIFICATION_TOKENS } from '../notification.tokens';

// -----------------------------------------------------------------------------
// Notification — Internal Command
// -----------------------------------------------------------------------------

import type { RecordNotificationDeliveryAttemptCommand } from '../commands/record-notification-delivery-attempt.command';

// -----------------------------------------------------------------------------
// Notification — Domain Aggregate
// -----------------------------------------------------------------------------

import { NotificationAggregate } from '../../domain/aggregates/notification.aggregate';

// -----------------------------------------------------------------------------
// Notification — Domain Repository
// -----------------------------------------------------------------------------

import type { NotificationRepository } from '../../domain/repositories/notification.repository';

// -----------------------------------------------------------------------------
// Notification — Domain Exceptions
// -----------------------------------------------------------------------------

import { NotificationException } from '../../domain/exceptions/notification.exception';

// =============================================================================
// Handler
// =============================================================================

@Injectable()
export class RecordNotificationDeliveryAttemptHandler implements CommandHandler<
  RecordNotificationDeliveryAttemptCommand,
  NotificationAggregate
> {
  // ===========================================================================
  // Constructor
  // ===========================================================================

  public constructor(
    @Inject(NOTIFICATION_TOKENS.REPOSITORIES.NOTIFICATION)
    private readonly notificationRepository: NotificationRepository,
  ) {}

  // ===========================================================================
  // Execute
  // ===========================================================================

  public async execute(
    command: RecordNotificationDeliveryAttemptCommand,
  ): Promise<NotificationAggregate> {
    // -------------------------------------------------------------------------
    // 1. Validate Command
    // -------------------------------------------------------------------------

    if (command === undefined || command === null) {
      throw new Error(
        'Record Notification Delivery Attempt command is required.',
      );
    }

    // -------------------------------------------------------------------------
    // 2. Load Owning Notification Aggregate
    // -------------------------------------------------------------------------

    const aggregate = await this.notificationRepository.findByPublicId(
      command.notificationPublicId,
    );

    if (aggregate === null) {
      throw new NotificationException(
        `Notification '${command.notificationPublicId.value}' was not found.`,
      );
    }

    // -------------------------------------------------------------------------
    // 3. Locate Notification Delivery
    // -------------------------------------------------------------------------

    const delivery = aggregate.getDeliveryByPublicId(command.deliveryPublicId);

    if (delivery === undefined) {
      throw new NotificationException(
        `Notification delivery '${command.deliveryPublicId.value}' was not found.`,
      );
    }

    // -------------------------------------------------------------------------
    // 4. Reject IN_APP Delivery
    // -------------------------------------------------------------------------
    //
    // IN_APP delivery represents availability in the recipient's inbox.
    // It does not involve an external provider attempt.
    //
    // -------------------------------------------------------------------------

    if (delivery.isInApp()) {
      throw new NotificationException(
        'IN_APP delivery does not support external provider attempts.',
      );
    }

    // -------------------------------------------------------------------------
    // 5. Record Attempt Through Notification Aggregate
    // -------------------------------------------------------------------------

    aggregate.recordDeliveryAttempt(
      delivery.id,
      command.correlationId,
      command.causationId,
      command.attemptedAt,
    );

    // -------------------------------------------------------------------------
    // 6. Persist Notification Aggregate
    // -------------------------------------------------------------------------

    await this.notificationRepository.save(aggregate);

    // -------------------------------------------------------------------------
    // 7. Return Updated Aggregate
    // -------------------------------------------------------------------------

    return aggregate;
  }
}

// =============================================================================
// Default Export
// =============================================================================

export default RecordNotificationDeliveryAttemptHandler;
