// -----------------------------------------------------------------------------
// Notification — Get Notification Query
// -----------------------------------------------------------------------------
//
// Application query for retrieving a single Notification aggregate by its
// public identifier.
//
// The query handler is responsible for loading the complete Notification
// aggregate through NotificationRepository.findByPublicId().
//
// When recipientPublicId is supplied, the query handler must verify that
// the Notification belongs to that recipient before returning the aggregate.
//
// Aggregate:
//
// NotificationAggregate
// ├── NotificationEntity
// └── NotificationDeliveryEntity[]
//
// This query does NOT:
//
// - modify the Notification aggregate;
// - modify NotificationEntity;
// - modify NotificationDeliveryEntity;
// - access Prisma;
// - access infrastructure directly;
// - perform HTTP authorization;
// - validate recipient Identity existence;
// - publish domain events;
// - perform application orchestration.
//
// Recipient ownership verification belongs to the application query handler.
//
// -----------------------------------------------------------------------------

// -----------------------------------------------------------------------------
// Foundation
// -----------------------------------------------------------------------------

import type { Query } from '../../../../foundation/kernel/application/query';

// -----------------------------------------------------------------------------
// Value Objects
// -----------------------------------------------------------------------------

import type { NotificationMemberPublicId } from '../../domain/value-objects/notification-member-public-id.vo';

import type { NotificationPublicId } from '../../domain/value-objects/notification-public-id.vo';

// =============================================================================
// Query
// =============================================================================

export class GetNotificationQuery implements Query {
  public constructor(
    /**
     * Public identifier of the Notification aggregate.
     */
    public readonly publicId: NotificationPublicId,

    /**
     * Optional recipient ownership scope.
     *
     * When supplied, the query handler must only return a Notification
     * belonging to this recipient.
     *
     * When omitted, the query is intended for authorized administrative
     * or trusted internal workflows.
     */
    public readonly recipientPublicId?: NotificationMemberPublicId,
  ) {}
}

// -----------------------------------------------------------------------------
// Default Export
// -----------------------------------------------------------------------------

export default GetNotificationQuery;
