// -----------------------------------------------------------------------------
// sisiMove — Platform Owner Get Query
// -----------------------------------------------------------------------------
//
// Application query for retrieving the authoritative SisiMove Platform Owner.
//
// The Platform Owner is the root of the Platform Ownership aggregate:
//
// PlatformOwnershipAggregate
// ├── PlatformOwnerEntity
// ├── PlatformOwnershipChangeRequestEntity[]
// └── PlatformOwnershipAuditEventEntity[]
//
// The query does not access persistence directly.
// Repository access and aggregate rehydration belong to the query handler.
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
 * Query for retrieving the authoritative Platform Owner aggregate.
 *
 * There is one designated Platform Owner, so no identifier is required.
 */
export class GetPlatformOwnerQuery extends Query {
  public constructor() {
    super();
  }
}

// -----------------------------------------------------------------------------
// Default Export
// -----------------------------------------------------------------------------

export default GetPlatformOwnerQuery;
