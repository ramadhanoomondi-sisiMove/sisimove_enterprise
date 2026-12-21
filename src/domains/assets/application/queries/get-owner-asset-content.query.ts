// -----------------------------------------------------------------------------
// Assets — Get Owner Asset Content Query
// -----------------------------------------------------------------------------
//
// Application query for retrieving physical content of an Asset owned by
// the authenticated Identity.
//
// SECURITY:
//
// - Asset identity is represented by AssetPublicId.
// - Ownership identity is represented by AssetIdentityPublicId.
// - The authenticated Identity must be supplied by the application caller.
// - Physical storage addressing is never accepted by this query.
//
// -----------------------------------------------------------------------------

import type { Query } from '../../../../foundation/kernel/application/query';

import type {
  AssetPublicId,
  AssetIdentityPublicId,
} from '../../domain/value-objects';

// =============================================================================
// Query
// =============================================================================

export class GetOwnerAssetContentQuery implements Query {
  public constructor(
    public readonly publicId: AssetPublicId,
    public readonly authenticatedIdentityPublicId: AssetIdentityPublicId,
  ) {}
}

// -----------------------------------------------------------------------------
// Default Export
// -----------------------------------------------------------------------------

export default GetOwnerAssetContentQuery;
