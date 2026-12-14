// -----------------------------------------------------------------------------
// sisiMove — Verify Platform Owner Query
// -----------------------------------------------------------------------------
//
// Application query for verifying whether an Identity is the designated
// SisiMove Platform Owner.
//
// The query carries a domain-ready Identity public identifier.
//
// Verification logic belongs to the application/query layer.
// Repository access and ownership comparison belong to the query handler.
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
 * Query for verifying whether an Identity is the designated Platform Owner.
 */
export class VerifyPlatformOwnerQuery extends Query {
  public constructor(
    /**
     * Public identity of the Identity being verified.
     */
    public readonly identityPublicId: PlatformOwnerIdentityPublicId,
  ) {
    super();
  }
}

// -----------------------------------------------------------------------------
// Default Export
// -----------------------------------------------------------------------------

export default VerifyPlatformOwnerQuery;
