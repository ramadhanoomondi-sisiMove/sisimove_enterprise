// -----------------------------------------------------------------------------
// SisiMove — Platform Ownership Protection Service
// -----------------------------------------------------------------------------
//
// Responsibilities:
// - Protect the designated SisiMove Platform Owner.
// - Verify that an actor is the currently designated Platform Owner.
// - Prevent direct removal of the Platform Owner.
// - Prevent direct replacement of the Platform Owner.
// - Enforce the protected ownership-management boundary.
//
// Security responsibilities:
// - Ordinary administrator roles do not grant Platform Ownership authority.
// - Developer roles do not grant Platform Ownership authority.
// - Normal ownership-management operations require the designated owner.
// - Ownership transfer must use the protected change-request workflow.
// - Exceptional recovery must use the separate recovery workflow.
//
// This is application-level protection.
// It does NOT replace infrastructure-level security controls.
// -----------------------------------------------------------------------------

import { Injectable } from '@nestjs/common';

// -----------------------------------------------------------------------------
// Domain — Aggregates
// -----------------------------------------------------------------------------

import type { PlatformOwnershipAggregate } from '../../domain/aggregates/platform-ownership.aggregate';

// -----------------------------------------------------------------------------
// Domain — Exceptions
// -----------------------------------------------------------------------------

import { PlatformOwnerCannotBeRemovedException } from '../../domain/exceptions/platform-owner-cannot-be-removed.exception';

import { PlatformOwnerCannotBeReplacedException } from '../../domain/exceptions/platform-owner-cannot-be-replaced.exception';

import { PlatformOwnershipChangeNotAuthorizedException } from '../../domain/exceptions/platform-ownership-change-not-authorized.exception';

// -----------------------------------------------------------------------------
// Domain — Value Objects
// -----------------------------------------------------------------------------

import type {
  PlatformOwnerIdentityPublicId,
  PlatformOwnershipActorPublicId,
} from '../../domain/value-objects';

// =============================================================================
// Service
// =============================================================================

@Injectable()
export class PlatformOwnershipProtectionService {
  // ===========================================================================
  // Verify Platform Owner Authority
  // ===========================================================================

  /**
   * Ensures that the supplied actor is the currently designated Platform Owner.
   *
   * Ordinary RBAC roles and administrator permissions cannot satisfy this
   * ownership-specific authorization requirement.
   *
   * @param aggregate Current Platform Ownership aggregate.
   * @param actorIdentityPublicId Identity of the authenticated actor.
   *
   * @throws PlatformOwnershipChangeNotAuthorizedException
   *         When the actor is not the designated Platform Owner.
   */
  public assertPlatformOwner(
    aggregate: PlatformOwnershipAggregate,
    actorIdentityPublicId: PlatformOwnershipActorPublicId,
  ): void {
    if (!aggregate.isOwner(actorIdentityPublicId)) {
      throw new PlatformOwnershipChangeNotAuthorizedException(
        'Only the designated Platform Owner may perform this operation.',
      );
    }
  }

  // ===========================================================================
  // Prevent Owner Removal
  // ===========================================================================

  /**
   * Prevents direct removal of the designated Platform Owner.
   *
   * The platform must always retain one authoritative Platform Owner.
   * Removal through ordinary administration or account-management workflows
   * is prohibited.
   *
   * @throws PlatformOwnerCannotBeRemovedException
   */
  public assertOwnerCannotBeRemoved(): never {
    throw new PlatformOwnerCannotBeRemovedException(
      'The designated Platform Owner cannot be removed. ' +
        'Platform Ownership must remain assigned to one Identity.',
    );
  }

  // ===========================================================================
  // Prevent Direct Owner Replacement
  // ===========================================================================

  /**
   * Prevents direct replacement of the designated Platform Owner.
   *
   * Ownership changes must pass through the protected ownership-change
   * request, approval, and completion workflow, or the exceptional recovery
   * workflow.
   *
   * @param currentOwnerIdentityPublicId Currently designated owner.
   * @param proposedOwnerIdentityPublicId Proposed replacement owner.
   *
   * @throws PlatformOwnerCannotBeReplacedException
   *         When direct replacement is attempted.
   */
  public assertOwnerIdentityUnchanged(
    currentOwnerIdentityPublicId: PlatformOwnerIdentityPublicId,
    proposedOwnerIdentityPublicId: PlatformOwnerIdentityPublicId,
  ): void {
    if (!currentOwnerIdentityPublicId.equals(proposedOwnerIdentityPublicId)) {
      throw new PlatformOwnerCannotBeReplacedException(
        'Direct Platform Owner replacement is prohibited. ' +
          'Use the protected ownership-change or recovery workflow.',
      );
    }
  }
}

// -----------------------------------------------------------------------------
// Default Export
// -----------------------------------------------------------------------------

export default PlatformOwnershipProtectionService;
