// -----------------------------------------------------------------------------
// Platform Ownership — Request Ownership Change Command
// -----------------------------------------------------------------------------
//
// Application command for requesting a change of the designated SisiMove
// Platform Owner.
//
// The command carries domain-ready identifiers and value objects rather than
// raw transport values.
//
// The command represents the intent to initiate a protected ownership-change
// workflow.
//
// Ownership lifecycle rules remain inside the Platform Ownership aggregate.
//
// This command does NOT:
//
// - Approve or complete an ownership transfer.
// - Directly replace the designated Platform Owner.
// - Perform Identity existence or status checks.
// - Grant ordinary RBAC permissions.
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
 * Command for requesting a change of the designated Platform Owner.
 *
 * The application handler is responsible for:
 *
 * - loading the current Platform Ownership aggregate;
 * - validating the requesting actor through the protected ownership
 *   authorization workflow;
 * - validating the proposed owner's Identity;
 * - invoking aggregate.requestOwnershipChange();
 * - persisting the aggregate;
 * - dispatching resulting domain events.
 *
 * The aggregate remains responsible for enforcing ownership lifecycle
 * invariants and preventing invalid ownership-change requests.
 *
 * A request does not itself transfer ownership. Approval and completion
 * remain separate protected operations.
 */
export class RequestPlatformOwnershipChangeCommand implements Command {
  // ===========================================================================
  // Constructor
  // ===========================================================================

  constructor(
    /**
     * Public identity of the Identity currently designated as Platform Owner.
     */
    public readonly currentOwnerIdentityPublicId: PlatformOwnerIdentityPublicId,

    /**
     * Public identity of the Identity proposed to become the new Platform
     * Owner.
     */
    public readonly proposedOwnerIdentityPublicId: PlatformOwnerIdentityPublicId,

    /**
     * Public identity of the actor requesting the ownership change.
     */
    public readonly requestedByIdentityPublicId: PlatformOwnershipActorPublicId,

    /**
     * Business reason explaining why the ownership change is being
     * requested.
     */
    public readonly reason: PlatformOwnershipReason,

    /**
     * Optional expiry timestamp for the ownership-change request.
     */
    public readonly expiresAt: Date | undefined,

    /**
     * Optional metadata associated with the ownership-change request.
     */
    public readonly metadata: Record<string, unknown> | undefined,

    /**
     * Timestamp at which the ownership-change request is created.
     */
    public readonly requestedAt: Date,

    /**
     * Correlation identifier for the command and resulting domain events.
     */
    public readonly correlationId: string,

    /**
     * Optional identifier of the command or operation that caused this
     * ownership-change request.
     */
    public readonly causationId?: string,
  ) {}
}
