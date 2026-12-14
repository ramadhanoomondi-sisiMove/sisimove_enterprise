/* -----------------------------------------------------------------------------
 * SisiMove — Approve Platform Ownership Change Handler
 * -----------------------------------------------------------------------------
 *
 * Handles approval of an exceptional Platform Ownership Change Request.
 *
 * Responsibilities:
 *
 * - Load the Platform Ownership aggregate.
 * - Verify the reviewing actor through the protected application workflow.
 * - Approve the specified ownership-change request.
 * - Persist the updated aggregate.
 * - Allow resulting domain events to be dispatched by the application
 *   infrastructure.
 *
 * Approval does NOT execute the ownership transfer.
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

import { ApprovePlatformOwnershipChangeCommand } from '../commands/approve-platform-ownership-change.command';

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
export class ApprovePlatformOwnershipChangeHandler implements CommandHandler<ApprovePlatformOwnershipChangeCommand> {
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
    command: ApprovePlatformOwnershipChangeCommand,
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
    // Approve Ownership Change Request
    // -------------------------------------------------------------------------

    aggregate.approveOwnershipChange(
      command.changeRequestPublicId,
      command.reviewedByIdentityPublicId,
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
