// -----------------------------------------------------------------------------
// Platform Ownership — Initialize Platform Owner Command
// -----------------------------------------------------------------------------
//
// Application command for initializing the designated SisiMove Platform Owner.
//
// The command carries domain-ready identifiers rather than raw transport
// values.
//
// The command represents the intent to establish the initial platform owner.
//
// Ownership initialization rules remain inside the Platform Ownership
// aggregate and domain model.
//
// This command does NOT:
//
// - Perform Identity existence or status checks.
// - Assign ordinary RBAC permissions.
// - Replace an existing platform owner.
// - Persist the Platform Ownership aggregate.
// - Dispatch domain events.
//
// Those responsibilities belong to the application handler and its
// collaborating services.
// -----------------------------------------------------------------------------

// -----------------------------------------------------------------------------
// Foundation
// -----------------------------------------------------------------------------

import type { Command } from '../../../../foundation/kernel/application/command';

// -----------------------------------------------------------------------------
// Domain Value Objects
// -----------------------------------------------------------------------------

import type {
  PlatformOwnerIdentityPublicId,
  PlatformOwnerAppointedByPublicId,
} from '../../domain/value-objects';

// -----------------------------------------------------------------------------
// Command
// -----------------------------------------------------------------------------

/**
 * Command for initializing the designated SisiMove Platform Owner.
 *
 * The application handler is responsible for:
 *
 * - checking whether a Platform Owner has already been initialized;
 * - validating the proposed owner's Identity;
 * - creating the Platform Ownership aggregate;
 * - persisting the aggregate;
 * - dispatching resulting domain events.
 *
 * The aggregate remains responsible for enforcing ownership invariants.
 *
 * Initialization is a protected platform-level operation and must not be
 * exposed as an ordinary administrator or developer RBAC capability.
 */
export class InitializePlatformOwnerCommand implements Command {
  // ===========================================================================
  // Constructor
  // ===========================================================================

  constructor(
    /**
     * Public identity of the Identity designated as the initial Platform
     * Owner.
     */
    public readonly ownerIdentityPublicId: PlatformOwnerIdentityPublicId,

    /**
     * Public identity of the actor responsible for appointing the initial
     * Platform Owner.
     *
     * Undefined when initialization is performed through an authorized
     * bootstrap process without an appointing Identity.
     */
    public readonly appointedByIdentityPublicId:
      PlatformOwnerAppointedByPublicId | undefined,

    /**
     * Correlation identifier for the command and resulting domain events.
     */
    public readonly correlationId: string,

    /**
     * Optional identifier of the command or operation that caused this
     * initialization command.
     */
    public readonly causationId?: string,
  ) {}
}
