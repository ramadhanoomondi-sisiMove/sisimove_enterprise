/* -----------------------------------------------------------------------------
 * SisiMove — Request Platform Ownership Change Handler
 * -----------------------------------------------------------------------------
 *
 * Handles the exceptional workflow for requesting a change to the designated
 * Platform Owner.
 *
 * Responsibilities:
 *
 * - Load the Platform Ownership aggregate.
 * - Verify that the supplied current owner matches the designated owner.
 * - Delegate ownership-change request creation to the aggregate.
 * - Persist the updated aggregate.
 *
 * Authorization and Identity validation must also be enforced by the
 * application security boundary. This handler does not grant ownership
 * privileges to ordinary administrators or developers.
 *
 * ----------------------------------------------------------------------------- */

import { Inject, Injectable } from '@nestjs/common';

// -----------------------------------------------------------------------------
// Foundation
// -----------------------------------------------------------------------------

import { CommandHandler } from '../../../../foundation/kernel/application/command-handler';

// -----------------------------------------------------------------------------
// Command
// -----------------------------------------------------------------------------

import { RequestPlatformOwnershipChangeCommand } from '../commands/request-platform-ownership-change.command';

// -----------------------------------------------------------------------------
// Domain
// -----------------------------------------------------------------------------

import { PlatformOwnerNotFoundException } from '../../domain/exceptions/platform-owner-not-found.exception';

import { PlatformOwnerIdentityInvalidException } from '../../domain/exceptions/platform-owner-identity-invalid.exception';

// -----------------------------------------------------------------------------
// Repository
// -----------------------------------------------------------------------------

import type { PlatformOwnershipRepository } from '../../domain/repositories/platform-ownership.repository';

// -----------------------------------------------------------------------------
// Tokens
// -----------------------------------------------------------------------------

import { PLATFORM_OWNERSHIP_TOKENS } from '../platform-ownership.tokens';

// =============================================================================
// Handler
// =============================================================================

@Injectable()
export class RequestPlatformOwnershipChangeHandler implements CommandHandler<RequestPlatformOwnershipChangeCommand> {
  public constructor(
    @Inject(PLATFORM_OWNERSHIP_TOKENS.REPOSITORY)
    private readonly platformOwnershipRepository: PlatformOwnershipRepository,
  ) {}

  // ===========================================================================
  // Execute
  // ===========================================================================

  public async execute(
    command: RequestPlatformOwnershipChangeCommand,
  ): Promise<void> {
    // -------------------------------------------------------------------------
    // Load aggregate
    // -------------------------------------------------------------------------

    const aggregate = await this.platformOwnershipRepository.find();

    if (aggregate === null) {
      throw new PlatformOwnerNotFoundException(
        'The designated Platform Owner has not been initialized.',
      );
    }

    // -------------------------------------------------------------------------
    // Verify current owner snapshot
    // -------------------------------------------------------------------------

    if (
      !aggregate.ownerIdentityPublicId.equals(
        command.currentOwnerIdentityPublicId,
      )
    ) {
      throw new PlatformOwnerIdentityInvalidException(
        'The supplied current owner does not match the designated Platform Owner.',
      );
    }

    // -------------------------------------------------------------------------
    // Request ownership change
    // -------------------------------------------------------------------------

    aggregate.requestOwnershipChange(
      command.proposedOwnerIdentityPublicId,
      command.requestedByIdentityPublicId,
      command.reason,
      command.correlationId,
      command.expiresAt,
      command.metadata,
      command.causationId,
    );

    // -------------------------------------------------------------------------
    // Persist aggregate
    // -------------------------------------------------------------------------

    await this.platformOwnershipRepository.save(aggregate);
  }
}
