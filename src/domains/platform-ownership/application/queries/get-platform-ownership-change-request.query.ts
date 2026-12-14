// -----------------------------------------------------------------------------
// sisiMove — Platform Ownership Change Request Get Query
// -----------------------------------------------------------------------------
//
// Application query for retrieving an individual Platform Ownership Change
// Request from the Platform Ownership aggregate.
//
// The query carries the domain-ready public identifier of the change request.
//
// Change requests remain aggregate-owned and are not independent aggregates.
//
// Repository access and request resolution belong to the query handler.
//
// -----------------------------------------------------------------------------

// -----------------------------------------------------------------------------
// Foundation
// -----------------------------------------------------------------------------

import { Query } from '../../../../foundation/kernel/application/query';

// -----------------------------------------------------------------------------
// Domain Value Objects
// -----------------------------------------------------------------------------

import type { PlatformOwnershipChangeRequestPublicId } from '../../domain/value-objects';

// -----------------------------------------------------------------------------
// Query
// -----------------------------------------------------------------------------

/**
 * Query for retrieving a Platform Ownership Change Request by public identity.
 */
export class GetPlatformOwnershipChangeRequestQuery extends Query {
  public constructor(
    /**
     * Public identity of the ownership change request to retrieve.
     */
    public readonly changeRequestPublicId: PlatformOwnershipChangeRequestPublicId,
  ) {
    super();
  }
}

// -----------------------------------------------------------------------------
// Default Export
// -----------------------------------------------------------------------------

export default GetPlatformOwnershipChangeRequestQuery;
