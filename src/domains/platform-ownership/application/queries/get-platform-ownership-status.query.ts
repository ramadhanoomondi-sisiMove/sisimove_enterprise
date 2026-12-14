// -----------------------------------------------------------------------------
// sisiMove — Platform Ownership Status Get Query
// -----------------------------------------------------------------------------
//
// Application query for retrieving the current status of Platform Ownership.
//
// The status query supports monitoring the authoritative ownership record and
// its exceptional ownership lifecycle state.
//
// The query does not access persistence directly.
// Repository access and status construction belong to the query handler.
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
 * Query for retrieving the current Platform Ownership status.
 *
 * No identifier is required because SisiMove maintains one authoritative
 * Platform Ownership aggregate.
 */
export class GetPlatformOwnershipStatusQuery extends Query {
  public constructor() {
    super();
  }
}

// -----------------------------------------------------------------------------
// Default Export
// -----------------------------------------------------------------------------

export default GetPlatformOwnershipStatusQuery;
