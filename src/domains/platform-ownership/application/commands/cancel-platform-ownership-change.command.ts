// -----------------------------------------------------------------------------
// Platform Ownership — Cancel Ownership Change Command
// -----------------------------------------------------------------------------
//
// Application command for cancelling a pending SisiMove Platform Ownership
// change request.
//
// The command carries domain-ready identifiers rather than raw transport
// values.
//
// The command represents the intent to cancel an existing ownership-change
// request.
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
  PlatformOwnershipChangeRequestPublicId,
  PlatformOwnershipActorPublicId,
} from '../../domain/value-objects';

// -----------------------------------------------------------------------------
// Command
// -----------------------------------------------------------------------------

/**
 * Command for cancelling a pending Platform Ownership change request.
 *
 * The application handler is responsible for:
 *
 * - loading the Platform Ownership aggregate;
 * - locating the ownership-change request;
 * - verifying that the cancelling actor is authorized through the protected
 *   ownership-management workflow;
 * - invoking aggregate.cancelOwnershipChange();
 * - persisting the aggregate;
 * - dispatching resulting domain events.
 *
 * The aggregate remains responsible for enforcing request lifecycle
 * invariants, including whether the request is eligible for cancellation.
 */
export class CancelPlatformOwnershipChangeCommand implements Command {
  // ===========================================================================
  // Constructor
  // ===========================================================================

  constructor(
    /**
     * Public identity of the ownership-change request to cancel.
     */
    public readonly changeRequestPublicId: PlatformOwnershipChangeRequestPublicId,

    /**
     * Public identity of the actor cancelling the ownership-change request.
     */
    public readonly cancelledByIdentityPublicId: PlatformOwnershipActorPublicId,

    /**
     * Business reason explaining why the ownership-change request is
     * cancelled.
     */
    public readonly cancellationReason: string,

    /**
     * Timestamp at which the cancellation is performed.
     */
    public readonly cancelledAt: Date,

    /**
     * Correlation identifier for the command and resulting domain events.
     */
    public readonly correlationId: string,

    /**
     * Optional identifier of the command or operation that caused this
     * cancellation command.
     */
    public readonly causationId?: string,
  ) {}
}
