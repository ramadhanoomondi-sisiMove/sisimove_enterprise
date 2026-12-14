// -----------------------------------------------------------------------------
// Platform Ownership — Complete Ownership Recovery Command
// -----------------------------------------------------------------------------
//
// Application command for completing an authorized SisiMove Platform
// Ownership recovery process.
//
// The command carries domain-ready identifiers and value objects rather than
// raw transport values.
//
// The command represents the intent to finalize an exceptional ownership
// recovery and establish the recovered Platform Owner Identity.
//
// Ownership recovery rules remain inside the Platform Ownership aggregate
// and the protected application workflow.
//
// This command does NOT:
//
// - Initiate an ownership recovery process.
// - Bypass exceptional recovery authorization.
// - Perform Identity existence or status checks.
// - Grant ordinary RBAC permissions.
// - Directly modify Identity records.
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
  PlatformOwnershipActorPublicId,
  PlatformOwnershipReason,
} from '../../domain/value-objects';

// -----------------------------------------------------------------------------
// Command
// -----------------------------------------------------------------------------

/**
 * Command for completing protected Platform Ownership recovery.
 *
 * The application handler is responsible for:
 *
 * - loading and locking the Platform Ownership aggregate;
 * - verifying that an authorized recovery process is in progress;
 * - validating the recovered owner's Identity;
 * - verifying the completing actor through the exceptional recovery
 *   authorization policy;
 * - invoking aggregate.completeOwnershipRecovery();
 * - persisting the aggregate atomically;
 * - dispatching resulting domain events.
 *
 * The aggregate remains responsible for enforcing ownership invariants.
 *
 * Recovery completion is an exceptional operation. It must not be exposed
 * through ordinary administrator or developer RBAC permissions.
 */
export class CompletePlatformOwnershipRecoveryCommand implements Command {
  // ===========================================================================
  // Constructor
  // ===========================================================================

  constructor(
    /**
     * Public identity of the Identity designated as the recovered
     * Platform Owner.
     */
    public readonly recoveredOwnerIdentityPublicId: PlatformOwnerIdentityPublicId,

    /**
     * Public identity of the actor completing the ownership recovery.
     */
    public readonly completedByIdentityPublicId: PlatformOwnershipActorPublicId,

    /**
     * Business reason explaining why the ownership recovery is completed.
     */
    public readonly reason: PlatformOwnershipReason,

    /**
     * Timestamp at which the ownership recovery is completed.
     */
    public readonly completedAt: Date,

    /**
     * Optional metadata containing recovery evidence or contextual
     * information.
     */
    public readonly metadata: Record<string, unknown> | undefined,

    /**
     * Correlation identifier for the command and resulting domain events.
     */
    public readonly correlationId: string,

    /**
     * Optional identifier of the command or operation that caused this
     * recovery-completion command.
     */
    public readonly causationId?: string,
  ) {}
}
