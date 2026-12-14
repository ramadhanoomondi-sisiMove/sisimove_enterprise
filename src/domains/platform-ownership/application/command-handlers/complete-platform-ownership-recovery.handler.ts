// -----------------------------------------------------------------------------
// SisiMove — Complete Platform Ownership Recovery Handler
// -----------------------------------------------------------------------------
//
// Handles completion of an authorized Platform Ownership recovery process.
//
// Responsibilities:
//
// - Load the Platform Ownership aggregate.
// - Verify the recovered owner's Identity.
// - Verify exceptional recovery authorization.
// - Complete the ownership recovery.
// - Preserve aggregate ownership invariants.
// - Persist the updated aggregate.
//
// This is an exceptional and highly protected operation.
//
// -----------------------------------------------------------------------------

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

import { CompletePlatformOwnershipRecoveryCommand } from '../commands/complete-platform-ownership-recovery.command';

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
export class CompletePlatformOwnershipRecoveryHandler implements CommandHandler<CompletePlatformOwnershipRecoveryCommand> {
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
    command: CompletePlatformOwnershipRecoveryCommand,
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
    // Complete Ownership Recovery
    // -------------------------------------------------------------------------

    aggregate.completeOwnershipRecovery(
      command.recoveredOwnerIdentityPublicId,
      command.completedByIdentityPublicId,
      command.reason.toString(),
      command.correlationId,
      command.completedAt,
      command.causationId,
    );

    // -------------------------------------------------------------------------
    // Persist Aggregate
    // -------------------------------------------------------------------------

    await this.platformOwnershipRepository.save(aggregate);
  }
}
