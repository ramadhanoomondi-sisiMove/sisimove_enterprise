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
// - make repeated read requests idempotent;
// - delegate the Notification read transition to the aggregate;
// - persist the updated aggregate;
// - resolve concurrent read requests safely;
// - return the authoritative aggregate state.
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
// Concurrency is resolved using the shared application-level
// AggregateConcurrencyConflictException.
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

import { AggregateConcurrencyConflictException } from '../../../../foundation/kernel/application/exceptions';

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
      throw this.notificationNotFound(command);
    }

    // -------------------------------------------------------------------------
    // Verify recipient ownership
    // -------------------------------------------------------------------------

    this.ensureRecipientOwnership(aggregate, command);

    // -------------------------------------------------------------------------
    // Idempotency — Already READ
    // -------------------------------------------------------------------------
    //
    // A repeated read request must not:
    //
    // - attempt another lifecycle transition;
    // - create another NotificationReadEvent;
    // - persist an unchanged aggregate;
    // - advance the aggregate persistence revision unnecessarily.
    //
    // NotificationEntity.read() only permits SENT -> READ.
    // Therefore, the application handler checks the current aggregate state
    // before delegating the transition.
    //
    // -------------------------------------------------------------------------

    if (aggregate.isRead()) {
      return aggregate;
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

    try {
      await this.notificationRepository.save(aggregate);

      return aggregate;
    } catch (error: unknown) {
      // -----------------------------------------------------------------------
      // Resolve concurrent read
      // -----------------------------------------------------------------------
      //
      // Another request may have persisted the READ transition after this
      // handler loaded its aggregate.
      //
      // The repository's optimistic concurrency check prevents this stale
      // aggregate from overwriting the newer persisted state.
      //
      // Reload the aggregate and determine whether the competing operation
      // already achieved the requested state.
      //
      // Only an already-READ aggregate resolves this conflict successfully.
      // Any other state must preserve and rethrow the original exception.
      //
      // -----------------------------------------------------------------------

      if (!(error instanceof AggregateConcurrencyConflictException)) {
        throw error;
      }

      const latestAggregate = await this.notificationRepository.findByPublicId(
        command.notificationPublicId,
      );

      // -----------------------------------------------------------------------
      // Verify aggregate still exists
      // -----------------------------------------------------------------------

      if (latestAggregate === null) {
        throw error;
      }

      // -----------------------------------------------------------------------
      // Recheck recipient ownership
      // -----------------------------------------------------------------------
      //
      // Ownership is checked again against the authoritative reloaded
      // aggregate before returning it.
      //
      // -----------------------------------------------------------------------

      this.ensureRecipientOwnership(latestAggregate, command);

      // -----------------------------------------------------------------------
      // Verify requested state was achieved by the competing operation
      // -----------------------------------------------------------------------

      if (latestAggregate.isRead()) {
        return latestAggregate;
      }

      // -----------------------------------------------------------------------
      // Conflict was not resolved
      // -----------------------------------------------------------------------
      //
      // Do not retry using the stale aggregate.
      // Do not suppress conflicts involving unrelated state transitions.
      //
      // The caller must reload the latest state before retrying.
      //
      // -----------------------------------------------------------------------

      throw error;
    }
  }

  // ===========================================================================
  // Recipient Ownership
  // ===========================================================================

  private ensureRecipientOwnership(
    aggregate: NotificationAggregate,
    command: ReadNotificationCommand,
  ): void {
    if (
      command.recipientPublicId !== undefined &&
      !aggregate.belongsToRecipient(command.recipientPublicId.value)
    ) {
      throw this.notificationNotFound(command);
    }
  }

  // ===========================================================================
  // Notification Not Found
  // ===========================================================================

  private notificationNotFound(
    command: ReadNotificationCommand,
  ): NotificationException {
    return new NotificationException(
      `Notification '${command.notificationPublicId.value}' was not found.`,
    );
  }
}

// -----------------------------------------------------------------------------
// Default Export
// -----------------------------------------------------------------------------

export default ReadNotificationHandler;
