// -----------------------------------------------------------------------------
// Notification — Read Notification Command Handler
// -----------------------------------------------------------------------------
//
// Application command handler for marking a Notification as READ.
//
// Aggregate:
//
// NotificationAggregate
// ├── NotificationEntity
// └── NotificationDeliveryEntity[]
//
// Responsibilities:
//
// - retrieve the Notification aggregate;
// - verify recipient ownership when a recipient scope is supplied;
// - delegate the Notification read transition to the aggregate;
// - persist the updated aggregate;
// - return the updated aggregate.
//
// This handler does NOT:
//
// - access Prisma directly;
// - perform persistence mapping;
// - implement Notification lifecycle rules;
// - determine Notification lifecycle eligibility;
// - manipulate NotificationEntity state directly;
// - manipulate NotificationDeliveryEntity state;
// - create domain events directly.
//
// Notification ownership is checked at the application boundary.
// Notification lifecycle behavior remains inside NotificationAggregate and
// NotificationEntity.
//
// -----------------------------------------------------------------------------

// -----------------------------------------------------------------------------
// NestJS
// -----------------------------------------------------------------------------

import { Inject, Injectable } from '@nestjs/common';

// -----------------------------------------------------------------------------
// Foundation
// -----------------------------------------------------------------------------

import type { CommandHandler } from '../../../../foundation/kernel/application/command-handler';

// -----------------------------------------------------------------------------
// Notification
// -----------------------------------------------------------------------------

import { NOTIFICATION_TOKENS } from '../notification.tokens';

// -----------------------------------------------------------------------------
// Command
// -----------------------------------------------------------------------------

import type { ReadNotificationCommand } from '../commands/read-notification.command';

// -----------------------------------------------------------------------------
// Domain — Aggregate
// -----------------------------------------------------------------------------

import { NotificationAggregate } from '../../domain/aggregates/notification.aggregate';

// -----------------------------------------------------------------------------
// Domain — Repository
// -----------------------------------------------------------------------------

import type { NotificationRepository } from '../../domain/repositories/notification.repository';

// -----------------------------------------------------------------------------
// Domain — Exceptions
// -----------------------------------------------------------------------------

import { NotificationException } from '../../domain/exceptions/notification.exception';

// =============================================================================
// Handler
// =============================================================================

@Injectable()
export class ReadNotificationHandler implements CommandHandler<
  ReadNotificationCommand,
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
    command: ReadNotificationCommand,
  ): Promise<NotificationAggregate> {
    // -------------------------------------------------------------------------
    // Load Notification aggregate
    // -------------------------------------------------------------------------

    const aggregate = await this.notificationRepository.findByPublicId(
      command.notificationPublicId,
    );

    // -------------------------------------------------------------------------
    // Verify Notification existence
    // -------------------------------------------------------------------------

    if (aggregate === null) {
      throw new NotificationException(
        `Notification '${command.notificationPublicId.value}' was not found.`,
      );
    }

    // -------------------------------------------------------------------------
    // Verify recipient ownership
    // -------------------------------------------------------------------------
    //
    // When recipientPublicId is supplied, this command is operating within
    // the authenticated recipient's Notification scope.
    //
    // The aggregate exposes the ownership check without requiring this
    // handler to access NotificationEntity directly.
    //
    // Return the same not-found response for a missing Notification and
    // a Notification belonging to another recipient. This avoids exposing
    // another member's Notification existence.
    //
    // When recipientPublicId is omitted, ownership is not checked here.
    // Such calls must be restricted to trusted internal or authorized
    // administrative workflows.
    //
    // -------------------------------------------------------------------------

    if (
      command.recipientPublicId !== undefined &&
      !aggregate.belongsToRecipient(command.recipientPublicId.value)
    ) {
      throw new NotificationException(
        `Notification '${command.notificationPublicId.value}' was not found.`,
      );
    }

    // -------------------------------------------------------------------------
    // Delegate Notification read transition
    // -------------------------------------------------------------------------
    //
    // NotificationAggregate owns:
    //
    // - Notification lifecycle validation;
    // - NotificationEntity.read();
    // - read timestamp validation;
    // - NotificationReadEvent creation.
    //
    // -------------------------------------------------------------------------

    aggregate.read(command.correlationId, command.causationId, command.readAt);

    // -------------------------------------------------------------------------
    // Persist updated aggregate
    // -------------------------------------------------------------------------

    await this.notificationRepository.save(aggregate);

    // -------------------------------------------------------------------------
    // Return aggregate
    // -------------------------------------------------------------------------

    return aggregate;
  }
}

// -----------------------------------------------------------------------------
// Default Export
// -----------------------------------------------------------------------------

export default ReadNotificationHandler;
