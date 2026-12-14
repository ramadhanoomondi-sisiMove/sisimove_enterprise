// -----------------------------------------------------------------------------
// sisiMove — Platform Ownership Audit Events List Query
// -----------------------------------------------------------------------------
//
// Application query for retrieving the append-only Platform Ownership audit
// event collection.
//
// Audit events are owned by the Platform Ownership aggregate:
//
// PlatformOwnershipAggregate
// └── PlatformOwnershipAuditEventEntity[]
//
// The query does not access persistence directly.
// Repository access and audit event retrieval belong to the query handler.
//
// -----------------------------------------------------------------------------

// -----------------------------------------------------------------------------
// Foundation
// -----------------------------------------------------------------------------

import { Query } from '../../../../foundation/kernel/application/query';

// -----------------------------------------------------------------------------
// Query
// -----------------------------------------------------------------------------

/**
 * Query for retrieving the Platform Ownership audit event collection.
 *
 * No identifier is required because all ownership audit events belong to the
 * authoritative Platform Ownership aggregate.
 */
export class ListPlatformOwnershipAuditEventsQuery extends Query {
  public constructor() {
    super();
  }
}

// -----------------------------------------------------------------------------
// Default Export
// -----------------------------------------------------------------------------

export default ListPlatformOwnershipAuditEventsQuery;
