// -----------------------------------------------------------------------------
// Platform Ownership — Reject Ownership Change Command
// -----------------------------------------------------------------------------
//
// Application command for rejecting a pending SisiMove Platform Ownership
// change request.
//
// The command carries domain-ready identifiers rather than raw transport
// values.
//
// The command represents the intent to reject an existing ownership-change
// request.
//
// Ownership lifecycle rules remain inside the Platform Ownership aggregate.
//
// This command does NOT:
//
// - Complete or transfer platform ownership.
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
 * Command for rejecting a pending Platform Ownership change request.
 *
 * The application handler is responsible for:
 *
 * - loading the Platform Ownership aggregate;
 * - locating the ownership-change request;
 * - verifying that the reviewing actor is authorized through the protected
 *   ownership-management workflow;
 * - invoking aggregate.rejectOwnershipChange();
 * - persisting the aggregate;
 * - dispatching resulting domain events.
 *
 * The aggregate remains responsible for enforcing request lifecycle
 * invariants, including pending status and expiry rules.
 *
 * Rejection prevents the requested ownership change from proceeding through
 * the normal approval and transfer workflow.
 */
export class RejectPlatformOwnershipChangeCommand implements Command {
  // ===========================================================================
  // Constructor
  // ===========================================================================

  constructor(
    /**
     * Public identity of the ownership-change request to reject.
     */
    public readonly changeRequestPublicId: PlatformOwnershipChangeRequestPublicId,

    /**
     * Public identity of the actor rejecting the ownership-change request.
     */
    public readonly reviewedByIdentityPublicId: PlatformOwnershipActorPublicId,

    /**
     * Reason explaining why the ownership-change request is rejected.
     */
    public readonly rejectionReason: string,

    /**
     * Timestamp at which the rejection is performed.
     */
    public readonly reviewedAt: Date,

    /**
     * Correlation identifier for the command and resulting domain events.
     */
    public readonly correlationId: string,

    /**
     * Optional identifier of the command or operation that caused this
     * rejection command.
     */
    public readonly causationId?: string,
  ) {}
}
