// -----------------------------------------------------------------------------
// Notification — Get Notification Query Handler
// -----------------------------------------------------------------------------
//
// Application handler for retrieving a single Notification aggregate by its
// public identifier.
//
// Aggregate:
//
// NotificationAggregate
// ├── NotificationEntity
// └── NotificationDeliveryEntity[]
//
// Responsibilities:
//
// - receive the GetNotificationQuery;
// - retrieve the complete Notification aggregate through the repository;
// - verify recipient ownership when a recipient scope is supplied;
// - return the aggregate to the caller.
//
// This handler does NOT:
//
// - modify the Notification aggregate;
// - modify NotificationEntity;
// - modify NotificationDeliveryEntity;
// - access Prisma;
// - access infrastructure directly;
// - perform HTTP authorization;
// - publish domain events;
// - perform application orchestration;
// - load Identity;
// - load Journey;
// - load Booking;
// - load Financial;
// - load Support.
//
// Recipient ownership verification belongs to the application query handler.
//
// -----------------------------------------------------------------------------

// -----------------------------------------------------------------------------
// NestJS
// -----------------------------------------------------------------------------

import { Inject, Injectable } from '@nestjs/common';

// -----------------------------------------------------------------------------
// Foundation
// -----------------------------------------------------------------------------

import type { QueryHandler } from '../../../../foundation/kernel/application/query-handler';

// -----------------------------------------------------------------------------
// Query
// -----------------------------------------------------------------------------

import { GetNotificationQuery } from '../queries/get-notification.query';

// -----------------------------------------------------------------------------
// Notification — Aggregate
// -----------------------------------------------------------------------------

import { NotificationAggregate } from '../../domain/aggregates/notification.aggregate';

// -----------------------------------------------------------------------------
// Notification — Repository
// -----------------------------------------------------------------------------

import type { NotificationRepository } from '../../domain/repositories/notification.repository';

// -----------------------------------------------------------------------------
// Notification — Exception
// -----------------------------------------------------------------------------

import { NotificationException } from '../../domain/exceptions/notification.exception';

// -----------------------------------------------------------------------------
// Notification — Tokens
// -----------------------------------------------------------------------------

import { NOTIFICATION_TOKENS } from '../notification.tokens';

// =============================================================================
// Handler
// =============================================================================

@Injectable()
export class GetNotificationHandler implements QueryHandler<
  GetNotificationQuery,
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
    query: GetNotificationQuery,
  ): Promise<NotificationAggregate> {
    // -------------------------------------------------------------------------
    // Load Notification aggregate
    // -------------------------------------------------------------------------

    const aggregate = await this.notificationRepository.findByPublicId(
      query.publicId,
    );

    // -------------------------------------------------------------------------
    // Verify Notification existence
    // -------------------------------------------------------------------------

    if (aggregate === null) {
      throw new NotificationException(
        `Notification '${query.publicId.value}' was not found.`,
      );
    }

    // -------------------------------------------------------------------------
    // Verify recipient ownership
    // -------------------------------------------------------------------------
    //
    // When recipientPublicId is supplied, the query is restricted to the
    // authenticated recipient's Notification scope.
    //
    // Use the aggregate's ownership operation rather than accessing
    // NotificationEntity directly.
    //
    // Return the same not-found response for a missing Notification and
    // a Notification belonging to another recipient.
    //
    // When recipientPublicId is omitted, this handler does not impose
    // recipient ownership restrictions. The caller must be authorized
    // independently for administrative or internal access.
    //
    // -------------------------------------------------------------------------

    if (
      query.recipientPublicId !== undefined &&
      !aggregate.belongsToRecipient(query.recipientPublicId.value)
    ) {
      throw new NotificationException(
        `Notification '${query.publicId.value}' was not found.`,
      );
    }

    // -------------------------------------------------------------------------
    // Return aggregate
    // -------------------------------------------------------------------------

    return aggregate;
  }
}

// -----------------------------------------------------------------------------
// Default Export
// -----------------------------------------------------------------------------

export default GetNotificationHandler;
