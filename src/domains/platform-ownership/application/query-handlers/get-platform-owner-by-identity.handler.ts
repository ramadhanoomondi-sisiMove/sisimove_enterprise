// -----------------------------------------------------------------------------
// sisiMove — Platform Owner By Identity Query Handler
// -----------------------------------------------------------------------------
//
// Application query handler responsible for retrieving the Platform Ownership
// aggregate by the designated owner's Identity public ID.
//
// Aggregate:
//
// PlatformOwnershipAggregate
// ├── PlatformOwnerEntity
// ├── PlatformOwnershipChangeRequestEntity[]
// └── PlatformOwnershipAuditEventEntity[]
//
// Responsibilities:
//
// 1. Retrieve the aggregate using the owner's Identity public ID.
// 2. Ensure the aggregate exists.
// 3. Return the complete aggregate.
//
// The handler does NOT:
//
// - modify the aggregate;
// - modify the Platform Owner;
// - modify ownership change requests;
// - modify audit events;
// - create domain events;
// - perform ownership transfers;
// - perform ownership recovery;
// - modify authorization.
//
// Query behavior belongs to the application layer.
// Aggregate rehydration belongs to the repository.
// Domain behavior remains inside PlatformOwnershipAggregate.
//
// -----------------------------------------------------------------------------

// -----------------------------------------------------------------------------
// NestJS
// -----------------------------------------------------------------------------

import { Inject, Injectable } from '@nestjs/common';

// -----------------------------------------------------------------------------
// Application — Tokens
// -----------------------------------------------------------------------------

import { PLATFORM_OWNERSHIP_TOKENS } from '../platform-ownership.tokens';

// -----------------------------------------------------------------------------
// Foundation
// -----------------------------------------------------------------------------

import type { QueryHandler } from '../../../../foundation/kernel/application/query-handler';

// -----------------------------------------------------------------------------
// Query
// -----------------------------------------------------------------------------

import type { GetPlatformOwnerByIdentityQuery } from '../queries/get-platform-owner-by-identity.query';

// -----------------------------------------------------------------------------
// Aggregate
// -----------------------------------------------------------------------------

import { PlatformOwnershipAggregate } from '../../domain/aggregates/platform-ownership.aggregate';

// -----------------------------------------------------------------------------
// Repository
// -----------------------------------------------------------------------------

import type { PlatformOwnershipRepository } from '../../domain/repositories/platform-ownership.repository';

// -----------------------------------------------------------------------------
// Exceptions
// -----------------------------------------------------------------------------

import { PlatformOwnerNotFoundException } from '../../domain/exceptions';

// -----------------------------------------------------------------------------
// Handler
// -----------------------------------------------------------------------------

/**
 * Handles retrieval of the Platform Ownership aggregate by owner Identity.
 *
 * The repository rehydrates the complete aggregate:
 *
 * PlatformOwnershipAggregate
 * ├── PlatformOwnerEntity
 * ├── PlatformOwnershipChangeRequestEntity[]
 * └── PlatformOwnershipAuditEventEntity[]
 *
 * The handler performs no domain mutation.
 */
@Injectable()
export class GetPlatformOwnerByIdentityHandler implements QueryHandler<
  GetPlatformOwnerByIdentityQuery,
  PlatformOwnershipAggregate
> {
  // ===========================================================================
  // Constructor
  // ===========================================================================

  public constructor(
    @Inject(PLATFORM_OWNERSHIP_TOKENS.REPOSITORY)
    private readonly repository: PlatformOwnershipRepository,
  ) {}

  // ===========================================================================
  // Execute
  // ===========================================================================

  public async execute(
    query: GetPlatformOwnerByIdentityQuery,
  ): Promise<PlatformOwnershipAggregate> {
    // -------------------------------------------------------------------------
    // 1. Retrieve aggregate by owner Identity public ID
    // -------------------------------------------------------------------------

    const aggregate = await this.repository.findByOwnerIdentityPublicId(
      query.identityPublicId,
    );

    // -------------------------------------------------------------------------
    // 2. Ensure aggregate exists
    // -------------------------------------------------------------------------

    if (aggregate === null) {
      throw new PlatformOwnerNotFoundException();
    }

    // -------------------------------------------------------------------------
    // 3. Return complete aggregate
    // -------------------------------------------------------------------------

    return aggregate;
  }
}

// -----------------------------------------------------------------------------
// Default Export
// -----------------------------------------------------------------------------

export default GetPlatformOwnerByIdentityHandler;
