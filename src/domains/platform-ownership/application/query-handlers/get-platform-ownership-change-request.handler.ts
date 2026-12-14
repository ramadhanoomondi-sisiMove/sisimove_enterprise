// -----------------------------------------------------------------------------
// sisiMove — Platform Ownership Change Request Get Query Handler
// -----------------------------------------------------------------------------
//
// Application query handler responsible for retrieving an individual
// Platform Ownership Change Request.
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
// 1. Load the authoritative Platform Ownership aggregate.
// 2. Ensure the aggregate exists.
// 3. Find the requested change request by public identity.
// 4. Ensure the change request exists.
// 5. Return the change request.
//
// The handler does NOT:
//
// - modify the aggregate;
// - modify the Platform Owner;
// - modify ownership change requests;
// - create domain events;
// - approve or reject ownership requests;
// - execute ownership transfers.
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

import type { GetPlatformOwnershipChangeRequestQuery } from '../queries/get-platform-ownership-change-request.query';

// -----------------------------------------------------------------------------
// Entity
// -----------------------------------------------------------------------------

import { PlatformOwnershipChangeRequestEntity } from '../../domain/entities/platform-ownership-change-request.entity';

// -----------------------------------------------------------------------------
// Repository
// -----------------------------------------------------------------------------

import type { PlatformOwnershipRepository } from '../../domain/repositories/platform-ownership.repository';

// -----------------------------------------------------------------------------
// Exceptions
// -----------------------------------------------------------------------------

import {
  PlatformOwnerNotFoundException,
  PlatformOwnershipChangeRequestNotFoundException,
} from '../../domain/exceptions';

// -----------------------------------------------------------------------------
// Handler
// -----------------------------------------------------------------------------

/**
 * Handles retrieval of an individual Platform Ownership Change Request.
 *
 * Change requests are retrieved through their owning aggregate.
 * They are not treated as independent aggregates.
 *
 * The handler performs no domain mutation.
 */
@Injectable()
export class GetPlatformOwnershipChangeRequestHandler implements QueryHandler<
  GetPlatformOwnershipChangeRequestQuery,
  PlatformOwnershipChangeRequestEntity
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
    query: GetPlatformOwnershipChangeRequestQuery,
  ): Promise<PlatformOwnershipChangeRequestEntity> {
    // -------------------------------------------------------------------------
    // 1. Load authoritative aggregate
    // -------------------------------------------------------------------------

    const aggregate = await this.repository.find();

    if (aggregate === null) {
      throw new PlatformOwnerNotFoundException();
    }

    // -------------------------------------------------------------------------
    // 2. Find requested change request
    // -------------------------------------------------------------------------

    const changeRequest = aggregate.findChangeRequest(
      query.changeRequestPublicId,
    );

    // -------------------------------------------------------------------------
    // 3. Ensure change request exists
    // -------------------------------------------------------------------------

    if (changeRequest === undefined) {
      throw new PlatformOwnershipChangeRequestNotFoundException(
        `Ownership change request ${query.changeRequestPublicId.value} was not found.`,
      );
    }

    // -------------------------------------------------------------------------
    // 4. Return change request
    // -------------------------------------------------------------------------

    return changeRequest;
  }
}

// -----------------------------------------------------------------------------
// Default Export
// -----------------------------------------------------------------------------

export default GetPlatformOwnershipChangeRequestHandler;
