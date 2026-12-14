// -----------------------------------------------------------------------------
// SisiMove — Initiate Platform Ownership Recovery Handler
// -----------------------------------------------------------------------------
//
// Handles initiation of an exceptional SisiMove Platform Ownership recovery
// process.
//
// Responsibilities:
//
// - Load the Platform Ownership aggregate.
// - Initiate the ownership recovery process.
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

import { InitiatePlatformOwnershipRecoveryCommand } from '../commands/initiate-platform-ownership-recovery.command';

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
export class InitiatePlatformOwnershipRecoveryHandler implements CommandHandler<InitiatePlatformOwnershipRecoveryCommand> {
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
    command: InitiatePlatformOwnershipRecoveryCommand,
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
    // Initiate Ownership Recovery
    // -------------------------------------------------------------------------

    aggregate.initiateOwnershipRecovery(
      command.initiatedByIdentityPublicId,
      command.reason.toString(),
      command.correlationId,
      command.initiatedAt,
      command.causationId,
    );

    // -------------------------------------------------------------------------
    // Persist Aggregate
    // -------------------------------------------------------------------------

    await this.platformOwnershipRepository.save(aggregate);
  }
}
