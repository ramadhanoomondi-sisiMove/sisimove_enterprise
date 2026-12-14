// -----------------------------------------------------------------------------
// Platform Ownership — Approve Ownership Change Command
// -----------------------------------------------------------------------------
//
// Application command for approving a pending SisiMove Platform Ownership
// change request.
//
// The command carries domain-ready identifiers rather than raw transport
// values.
//
// The command represents the intent to approve an existing ownership-change
// request.
//
// Ownership lifecycle rules remain inside the Platform Ownership aggregate.
//
// This command does NOT:
//
// - Complete an ownership transfer.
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
  PlatformOwnershipChangeRequestPublicId,
  PlatformOwnershipActorPublicId,
} from '../../domain/value-objects';

// -----------------------------------------------------------------------------
// Command
// -----------------------------------------------------------------------------

/**
 * Command for approving a pending Platform Ownership change request.
 *
 * The application handler is responsible for:
 *
 * - loading the Platform Ownership aggregate;
 * - locating the ownership-change request;
 * - verifying that the reviewing actor is authorized through the protected
 *   ownership-management workflow;
 * - invoking aggregate.approveOwnershipChange();
 * - persisting the aggregate;
 * - dispatching resulting domain events.
 *
 * The aggregate remains responsible for enforcing request lifecycle
 * invariants, including pending status and expiry rules.
 *
 * Approval does not itself transfer ownership. Transfer completion remains
 * a separate protected operation.
 */
export class ApprovePlatformOwnershipChangeCommand implements Command {
  // ===========================================================================
  // Constructor
  // ===========================================================================

  constructor(
    /**
     * Public identity of the ownership-change request to approve.
     */
    public readonly changeRequestPublicId: PlatformOwnershipChangeRequestPublicId,

    /**
     * Public identity of the actor approving the ownership-change request.
     */
    public readonly reviewedByIdentityPublicId: PlatformOwnershipActorPublicId,

    /**
     * Timestamp at which the approval is performed.
     */
    public readonly reviewedAt: Date,

    /**
     * Correlation identifier for the command and resulting domain events.
     */
    public readonly correlationId: string,

    /**
     * Optional identifier of the command or operation that caused this
     * approval command.
     */
    public readonly causationId?: string,
  ) {}
}
