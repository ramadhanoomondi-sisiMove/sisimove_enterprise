// -----------------------------------------------------------------------------
// Platform Ownership — Initiate Ownership Recovery Command
// -----------------------------------------------------------------------------
//
// Application command for initiating the protected recovery process for
// SisiMove Platform Ownership.
//
// The command carries domain-ready identifiers and value objects rather than
// raw transport values.
//
// The command represents the intent to initiate an exceptional ownership
// recovery workflow.
//
// Ownership recovery rules remain inside the Platform Ownership aggregate
// and the protected application workflow.
//
// This command does NOT:
//
// - Immediately replace the designated Platform Owner.
// - Complete an ownership recovery.
// - Perform Identity existence or status checks.
// - Grant ordinary RBAC permissions.
// - Bypass exceptional recovery authorization.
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
  PlatformOwnershipActorPublicId,
  PlatformOwnershipReason,
} from '../../domain/value-objects';

// -----------------------------------------------------------------------------
// Command
// -----------------------------------------------------------------------------

/**
 * Command for initiating protected Platform Ownership recovery.
 *
 * The application handler is responsible for:
 *
 * - loading the Platform Ownership aggregate;
 * - verifying that the recovery request satisfies the exceptional recovery
 *   authorization policy;
 * - validating the recovery actor and supporting evidence;
 * - invoking aggregate.initiateOwnershipRecovery();
 * - persisting the aggregate;
 * - dispatching resulting domain events.
 *
 * The aggregate remains responsible for enforcing ownership invariants.
 *
 * Recovery initiation does not itself change the designated Platform Owner.
 * Completion requires a separate protected command and workflow.
 */
export class InitiatePlatformOwnershipRecoveryCommand implements Command {
  // ===========================================================================
  // Constructor
  // ===========================================================================

  constructor(
    /**
     * Public identity of the actor initiating Platform Ownership recovery.
     */
    public readonly initiatedByIdentityPublicId: PlatformOwnershipActorPublicId,

    /**
     * Business reason explaining why exceptional ownership recovery is
     * required.
     */
    public readonly reason: PlatformOwnershipReason,

    /**
     * Timestamp at which the recovery process is initiated.
     */
    public readonly initiatedAt: Date,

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
     * recovery command.
     */
    public readonly causationId?: string,
  ) {}
}
