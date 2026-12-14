// -----------------------------------------------------------------------------
// sisiMove — Platform Ownership Status Query Handler
// -----------------------------------------------------------------------------
//
// Application query handler responsible for retrieving the current
// Platform Ownership status.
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
// 3. Build a read-only ownership status summary.
// 4. Return the status summary.
//
// The handler does NOT:
//
// - modify the aggregate;
// - modify the Platform Owner;
// - modify ownership change requests;
// - modify audit events;
// - create domain events;
// - perform ownership transfers;
// - initiate or complete recovery.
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

import type { GetPlatformOwnershipStatusQuery } from '../queries/get-platform-ownership-status.query';

// -----------------------------------------------------------------------------
// Repository
// -----------------------------------------------------------------------------

import type { PlatformOwnershipRepository } from '../../domain/repositories/platform-ownership.repository';

// -----------------------------------------------------------------------------
// Exceptions
// -----------------------------------------------------------------------------

import { PlatformOwnerNotFoundException } from '../../domain/exceptions';

// -----------------------------------------------------------------------------
// Status Result
// -----------------------------------------------------------------------------

/**
 * Read-only summary of the current Platform Ownership state.
 */
export interface PlatformOwnershipStatusResult {
  /** Public identity of the authoritative Platform Owner record. */
  platformOwnerPublicId: string;

  /** Identity public ID of the designated Platform Owner. */
  ownerIdentityPublicId: string;

  /** Date and time the current owner was appointed. */
  appointedAt: Date;

  /** Current ownership record version. */
  version: number;

  /** Number of ownership change requests. */
  totalChangeRequests: number;

  /** Number of pending ownership change requests. */
  pendingChangeRequests: number;

  /** Number of approved ownership change requests. */
  approvedChangeRequests: number;

  /** Number of recorded ownership audit events. */
  totalAuditEvents: number;

  /** Whether an exceptional ownership recovery is in progress. */
  recoveryInProgress: boolean;
}

// -----------------------------------------------------------------------------
// Handler
// -----------------------------------------------------------------------------

/**
 * Handles retrieval of the current Platform Ownership status.
 *
 * This handler derives its result from the authoritative aggregate.
 * It does not maintain a separate ownership status record.
 */
@Injectable()
export class GetPlatformOwnershipStatusHandler implements QueryHandler<
  GetPlatformOwnershipStatusQuery,
  PlatformOwnershipStatusResult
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
    query: GetPlatformOwnershipStatusQuery,
  ): Promise<PlatformOwnershipStatusResult> {
    // -------------------------------------------------------------------------
    // 1. Load authoritative aggregate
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
    // 3. Derive ownership status
    // -------------------------------------------------------------------------

    return {
      platformOwnerPublicId: aggregate.publicId.value,

      ownerIdentityPublicId: aggregate.ownerIdentityPublicId.value,

      appointedAt: aggregate.owner.appointedAt,

      version: aggregate.owner.version,

      totalChangeRequests: aggregate.changeRequests.length,

      pendingChangeRequests: aggregate.getPendingChangeRequests().length,

      approvedChangeRequests: aggregate.getApprovedChangeRequests().length,

      totalAuditEvents: aggregate.auditEvents.length,

      recoveryInProgress: aggregate.isRecoveryInProgress(),
    };
  }
}

// -----------------------------------------------------------------------------
// Default Export
// -----------------------------------------------------------------------------

export default GetPlatformOwnershipStatusHandler;
