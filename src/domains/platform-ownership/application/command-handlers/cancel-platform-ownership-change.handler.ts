/* -----------------------------------------------------------------------------
 * SisiMove — Cancel Platform Ownership Change Handler
 * -----------------------------------------------------------------------------
 *
 * Handles cancellation of a Platform Ownership Change Request.
 *
 * Responsibilities:
 *
 * - Load the Platform Ownership aggregate.
 * - Cancel the specified ownership-change request.
 * - Preserve aggregate ownership invariants.
 * - Persist the updated aggregate.
 *
 * Cancellation does not alter the designated Platform Owner.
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

import { CancelPlatformOwnershipChangeCommand } from '../commands/cancel-platform-ownership-change.command';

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
export class CancelPlatformOwnershipChangeHandler implements CommandHandler<CancelPlatformOwnershipChangeCommand> {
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
    command: CancelPlatformOwnershipChangeCommand,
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
    // Cancel Ownership Change Request
    // -------------------------------------------------------------------------

    aggregate.cancelOwnershipChange(
      command.changeRequestPublicId,
      command.cancelledByIdentityPublicId,
      command.cancellationReason,
      command.correlationId,
      command.cancelledAt,
      command.causationId,
    );

    // -------------------------------------------------------------------------
    // Persist Aggregate
    // -------------------------------------------------------------------------

    await this.platformOwnershipRepository.save(aggregate);
  }
}
