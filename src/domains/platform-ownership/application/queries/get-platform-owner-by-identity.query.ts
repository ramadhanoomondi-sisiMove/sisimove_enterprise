// -----------------------------------------------------------------------------
// sisiMove — Platform Owner By Identity Get Query
// -----------------------------------------------------------------------------
//
// Application query for retrieving the Platform Owner aggregate using the
// public identity of the designated owner.
//
// The query carries a domain-ready Identity public identifier.
//
// Repository access and aggregate rehydration belong to the query handler.
//
// -----------------------------------------------------------------------------

// -----------------------------------------------------------------------------
// Foundation
// -----------------------------------------------------------------------------

import { Query } from '../../../../foundation/kernel/application/query';

// -----------------------------------------------------------------------------
// Domain Value Objects
// -----------------------------------------------------------------------------

import type { PlatformOwnerIdentityPublicId } from '../../domain/value-objects';

// -----------------------------------------------------------------------------
// Query
// -----------------------------------------------------------------------------

/**
 * Query for retrieving the Platform Owner aggregate by owner Identity.
 */
export class GetPlatformOwnerByIdentityQuery extends Query {
  public constructor(
    /**
     * Public identity of the Identity record associated with the Platform
     * Owner.
     */
    public readonly identityPublicId: PlatformOwnerIdentityPublicId,
  ) {
    super();
  }
}

// -----------------------------------------------------------------------------
// Default Export
// -----------------------------------------------------------------------------

export default GetPlatformOwnerByIdentityQuery;
