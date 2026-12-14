// -----------------------------------------------------------------------------
// sisiMove — Platform Ownership Change Requests List Query
// -----------------------------------------------------------------------------
//
// Application query for retrieving the Platform Ownership Change Request
// collection.
//
// Ownership change requests are owned by the Platform Ownership aggregate:
//
// PlatformOwnershipAggregate
// └── PlatformOwnershipChangeRequestEntity[]
//
// The query does not access persistence directly.
// Repository access and collection retrieval belong to the query handler.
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
 * Query for retrieving the Platform Ownership Change Request collection.
 *
 * No identifier is required because all change requests belong to the
 * authoritative Platform Ownership aggregate.
 */
export class ListPlatformOwnershipChangeRequestsQuery extends Query {
  public constructor() {
    super();
  }
}

// -----------------------------------------------------------------------------
// Default Export
// -----------------------------------------------------------------------------

export default ListPlatformOwnershipChangeRequestsQuery;
