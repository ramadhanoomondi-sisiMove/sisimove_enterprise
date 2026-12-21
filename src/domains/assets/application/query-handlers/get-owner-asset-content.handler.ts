// -----------------------------------------------------------------------------
// Assets — Get Owner Asset Content Query Handler
// -----------------------------------------------------------------------------
//
// Application query handler for retrieving physical content of an Asset
// owned by the authenticated Identity.
//
// Responsibilities:
//
// - resolve the Asset aggregate;
// - verify authenticated Identity ownership;
// - verify Asset readiness and usability;
// - retrieve physical content through AssetStoragePort;
// - return content and the Asset's recorded MIME type.
//
// SECURITY:
//
// - An Identity can retrieve only its own Assets.
// - Ownership mismatch is deliberately reported as AssetNotFoundException.
// - Private visibility is permitted because ownership is verified.
// - No physical storage addressing is accepted from the caller.
//
// The handler does NOT:
//
// - perform HTTP authentication;
// - access Prisma directly;
// - access concrete storage-provider SDKs;
// - generate public URLs;
// - modify Asset state.
//
// -----------------------------------------------------------------------------

import { Inject, Injectable } from '@nestjs/common';

import type { QueryHandler } from '../../../../foundation/kernel/application/query-handler';

import { ASSET_TOKENS } from '../asset.tokens';

import type {
  AssetStorageObjectContent,
  AssetStoragePort,
} from '../ports/asset-storage.port';

import type { GetOwnerAssetContentQuery } from '../queries/get-owner-asset-content.query';

import type { AssetRepository } from '../../domain/repositories/asset.repository';

import { AssetNotFoundException } from '../../domain/exceptions/asset-not-found.exception';

// =============================================================================
// Handler
// =============================================================================

@Injectable()
export class GetOwnerAssetContentHandler implements QueryHandler<
  GetOwnerAssetContentQuery,
  AssetStorageObjectContent
> {
  // ===========================================================================
  // Constructor
  // ===========================================================================

  public constructor(
    @Inject(ASSET_TOKENS.REPOSITORIES.ASSET)
    private readonly assetRepository: AssetRepository,

    @Inject(ASSET_TOKENS.APPLICATION_SERVICES.ASSET_STORAGE)
    private readonly assetStorage: AssetStoragePort,
  ) {}

  // ===========================================================================
  // Execute
  // ===========================================================================

  public async execute(
    query: GetOwnerAssetContentQuery,
  ): Promise<AssetStorageObjectContent> {
    // -------------------------------------------------------------------------
    // Load Asset aggregate
    // -------------------------------------------------------------------------

    const aggregate = await this.assetRepository.findByPublicId(query.publicId);

    // -------------------------------------------------------------------------
    // Verify ownership and lifecycle
    // -------------------------------------------------------------------------

    if (
      aggregate === null ||
      !aggregate.belongsToIdentity(query.authenticatedIdentityPublicId) ||
      !aggregate.isReady() ||
      !aggregate.isUsable()
    ) {
      throw new AssetNotFoundException(
        `Asset with public ID ${query.publicId.value} was not found.`,
      );
    }

    // -------------------------------------------------------------------------
    // Retrieve physical content
    // -------------------------------------------------------------------------

    const content = await this.assetStorage.get(
      aggregate.storageProvider,
      aggregate.bucket,
      aggregate.objectKey,
    );

    if (content === null) {
      throw new AssetNotFoundException(
        `Asset with public ID ${query.publicId.value} was not found.`,
      );
    }

    // -------------------------------------------------------------------------
    // Return content with authoritative Asset metadata
    // -------------------------------------------------------------------------

    return {
      ...content,
      mimeType: aggregate.mimeType,
    };
  }
}

// -----------------------------------------------------------------------------
// Default Export
// -----------------------------------------------------------------------------

export default GetOwnerAssetContentHandler;
