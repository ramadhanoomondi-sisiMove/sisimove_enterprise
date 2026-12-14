// -----------------------------------------------------------------------------
// Platform Ownership — Initialize Platform Owner Command Handler
// -----------------------------------------------------------------------------
//
// Application handler responsible for initializing the designated SisiMove
// Platform Owner.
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
// 1. Check whether a Platform Owner has already been initialized.
// 2. Create the Platform Ownership aggregate.
// 3. Allow the aggregate to enforce ownership invariants.
// 4. Allow the aggregate to record PlatformOwnerInitializedEvent.
// 5. Persist the aggregate.
// 6. Return the initialized aggregate.
//
// The handler does NOT:
//
// - modify PlatformOwnerEntity directly;
// - assign ordinary RBAC permissions;
// - create domain events;
// - replace an existing Platform Owner;
// - perform ownership recovery;
// - manage Identity records.
//
// Domain behavior belongs to PlatformOwnershipAggregate.
// Persistence belongs to PlatformOwnershipRepository.
// Orchestration belongs to this handler.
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

import type { CommandHandler } from '../../../../foundation/kernel/application/command-handler';

// -----------------------------------------------------------------------------
// Command
// -----------------------------------------------------------------------------

import type { InitializePlatformOwnerCommand } from '../commands/initialize-platform-owner.command';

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

import { PlatformOwnerAlreadyInitializedException } from '../../domain/exceptions';

// -----------------------------------------------------------------------------
// Handler
// -----------------------------------------------------------------------------

/**
 * Handles initialization of the designated SisiMove Platform Owner.
 *
 * The handler delegates ownership creation and invariant enforcement to
 * PlatformOwnershipAggregate.
 *
 * The repository remains responsible for aggregate persistence.
 *
 * Initialization is a protected platform-level operation and must not be
 * exposed as an ordinary administrator or developer RBAC capability.
 */
@Injectable()
export class InitializePlatformOwnerHandler implements CommandHandler<
  InitializePlatformOwnerCommand,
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
    command: InitializePlatformOwnerCommand,
  ): Promise<PlatformOwnershipAggregate> {
    // -------------------------------------------------------------------------
    // 1. Check whether the Platform Owner already exists
    // -------------------------------------------------------------------------

    const alreadyInitialized = await this.repository.exists();

    // -------------------------------------------------------------------------
    // 2. Prevent duplicate initialization
    // -------------------------------------------------------------------------

    if (alreadyInitialized) {
      throw new PlatformOwnerAlreadyInitializedException();
    }

    // -------------------------------------------------------------------------
    // 3. Create the Platform Ownership aggregate
    // -------------------------------------------------------------------------
    //
    // The aggregate owns:
    //
    // - PlatformOwnerEntity creation;
    // - initial owner appointment;
    // - initial ownership version;
    // - PlatformOwnerInitializedEvent creation;
    // - initial ownership audit event creation.
    //
    // The handler deliberately does not construct these domain objects
    // independently.
    // -------------------------------------------------------------------------

    const aggregate = PlatformOwnershipAggregate.create(
      {
        ownerIdentityPublicId: command.ownerIdentityPublicId,
        appointedByIdentityPublicId: command.appointedByIdentityPublicId,
      },
      command.correlationId,
      command.causationId,
    );

    // -------------------------------------------------------------------------
    // 4. Persist the aggregate
    // -------------------------------------------------------------------------
    //
    // Repository infrastructure is responsible for persisting the owner,
    // initial audit event, and aggregate-owned state atomically.
    // -------------------------------------------------------------------------

    await this.repository.save(aggregate);

    // -------------------------------------------------------------------------
    // 5. Return initialized aggregate
    // -------------------------------------------------------------------------

    return aggregate;
  }
}

// -----------------------------------------------------------------------------
// Default Export
// -----------------------------------------------------------------------------

export default InitializePlatformOwnerHandler;
