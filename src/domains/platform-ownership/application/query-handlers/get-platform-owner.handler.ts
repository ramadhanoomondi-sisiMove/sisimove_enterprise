// -----------------------------------------------------------------------------
// sisiMove — Platform Owner Get Query Handler
// -----------------------------------------------------------------------------
//
// Application query handler responsible for retrieving the authoritative
// SisiMove Platform Ownership aggregate.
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
// 1. Load the complete Platform Ownership aggregate.
// 2. Ensure the aggregate exists.
// 3. Return the aggregate.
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
// - perform authorization changes.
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

import type { GetPlatformOwnerQuery } from '../queries/get-platform-owner.query';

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
 * Handles retrieval of the authoritative Platform Ownership aggregate.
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
export class GetPlatformOwnerHandler implements QueryHandler<
  GetPlatformOwnerQuery,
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
    query: GetPlatformOwnerQuery,
  ): Promise<PlatformOwnershipAggregate> {
    // -------------------------------------------------------------------------
    // 1. Load the authoritative aggregate
    // -------------------------------------------------------------------------

    void query;

    const aggregate = await this.repository.find();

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

export default GetPlatformOwnerHandler;
