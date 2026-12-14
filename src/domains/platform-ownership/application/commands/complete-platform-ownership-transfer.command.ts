// -----------------------------------------------------------------------------
// Platform Ownership — Complete Ownership Transfer Command
// -----------------------------------------------------------------------------
//
// Application command for completing an approved SisiMove Platform Ownership
// transfer.
//
// The command carries domain-ready identifiers and value objects rather than
// raw transport values.
//
// The command represents the intent to finalize an approved ownership-change
// request and designate the proposed Identity as the new Platform Owner.
//
// Ownership lifecycle rules remain inside the Platform Ownership aggregate.
//
// This command does NOT:
//
// - Approve a pending ownership-change request.
// - Directly modify Identity records.
// - Grant ordinary RBAC permissions.
// - Bypass the protected ownership-transfer workflow.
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
  PlatformOwnershipReason,
} from '../../domain/value-objects';

// -----------------------------------------------------------------------------
// Command
// -----------------------------------------------------------------------------

/**
 * Command for completing an approved Platform Ownership transfer.
 *
 * The application handler is responsible for:
 *
 * - loading and locking the Platform Ownership aggregate;
 * - locating the approved ownership-change request;
 * - verifying that the completing actor is authorized through the protected
 *   ownership-transfer workflow;
 * - invoking aggregate.completeOwnershipTransfer();
 * - persisting the aggregate atomically;
 * - dispatching resulting domain events.
 *
 * The aggregate remains responsible for enforcing ownership invariants,
 * including request approval, expiry, and valid transfer completion.
 *
 * The transfer must preserve the single designated Platform Owner invariant.
 */
export class CompletePlatformOwnershipTransferCommand implements Command {
  // ===========================================================================
  // Constructor
  // ===========================================================================

  public constructor(
    /**
     * Public identity of the approved ownership-change request to complete.
     */
    public readonly changeRequestPublicId: PlatformOwnershipChangeRequestPublicId,

    /**
     * Public identity of the actor completing the ownership transfer.
     */
    public readonly completedByIdentityPublicId: PlatformOwnershipActorPublicId,

    /**
     * Business reason explaining why the ownership transfer is completed.
     */
    public readonly reason: PlatformOwnershipReason,

    /**
     * Timestamp at which the ownership transfer is completed.
     */
    public readonly completedAt: Date,

    /**
     * Correlation identifier for the command and resulting domain events.
     */
    public readonly correlationId: string,

    /**
     * Optional identifier of the command or operation that caused this
     * transfer-completion command.
     */
    public readonly causationId?: string,
  ) {}
}
