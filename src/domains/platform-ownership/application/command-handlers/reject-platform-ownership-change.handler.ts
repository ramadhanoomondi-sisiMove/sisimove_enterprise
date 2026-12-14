/* -----------------------------------------------------------------------------
 * SisiMove — Reject Platform Ownership Change Handler
 * -----------------------------------------------------------------------------
 *
 * Handles rejection of a pending Platform Ownership Change Request.
 *
 * Responsibilities:
 *
 * - Load the Platform Ownership aggregate.
 * - Reject the specified ownership-change request.
 * - Preserve aggregate ownership invariants.
 * - Persist the updated aggregate.
 *
 * Rejection does not alter the designated Platform Owner.
 *
 * ----------------------------------------------------------------------------- */

// -----------------------------------------------------------------------------
// NestJS
// -----------------------------------------------------------------------------

import { Inject, Injectable } from '@nestjs/common';

// -----------------------------------------------------------------------------
// Foundation
// -----------------------------------------------------------------------------

import { CommandHandler } from '../../../../foundation/kernel/application/command-handler';

// -----------------------------------------------------------------------------
// Command
// -----------------------------------------------------------------------------

import { RejectPlatformOwnershipChangeCommand } from '../commands/reject-platform-ownership-change.command';

// -----------------------------------------------------------------------------
// Domain Exceptions
// -----------------------------------------------------------------------------

import { PlatformOwnerNotFoundException } from '../../domain/exceptions/platform-owner-not-found.exception';

// -----------------------------------------------------------------------------
// Repository
// -----------------------------------------------------------------------------

import type { PlatformOwnershipRepository } from '../../domain/repositories/platform-ownership.repository';

// -----------------------------------------------------------------------------
// Application Tokens
// -----------------------------------------------------------------------------

import { PLATFORM_OWNERSHIP_TOKENS } from '../platform-ownership.tokens';

// =============================================================================
// Handler
// =============================================================================

@Injectable()
export class RejectPlatformOwnershipChangeHandler implements CommandHandler<RejectPlatformOwnershipChangeCommand> {
  // ===========================================================================
  // Constructor
  // ===========================================================================

  public constructor(
    @Inject(PLATFORM_OWNERSHIP_TOKENS.REPOSITORY)
    private readonly platformOwnershipRepository: PlatformOwnershipRepository,
  ) {}

  // ===========================================================================
  // Execute
  // ===========================================================================

  public async execute(
    command: RejectPlatformOwnershipChangeCommand,
  ): Promise<void> {
    // -------------------------------------------------------------------------
    // Load Platform Ownership Aggregate
    // -------------------------------------------------------------------------

    const aggregate = await this.platformOwnershipRepository.find();

    if (aggregate === null) {
      throw new PlatformOwnerNotFoundException(
        'The designated Platform Owner has not been initialized.',
      );
    }

    // -------------------------------------------------------------------------
    // Reject Ownership Change Request
    // -------------------------------------------------------------------------

    aggregate.rejectOwnershipChange(
      command.changeRequestPublicId,
      command.reviewedByIdentityPublicId,
      command.rejectionReason,
      command.correlationId,
      command.reviewedAt,
      command.causationId,
    );

    // -------------------------------------------------------------------------
    // Persist Aggregate
    // -------------------------------------------------------------------------

    await this.platformOwnershipRepository.save(aggregate);
  }
}
