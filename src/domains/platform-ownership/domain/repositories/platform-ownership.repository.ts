// -----------------------------------------------------------------------------
// Platform Ownership Repository
// -----------------------------------------------------------------------------
//
// Repository contract for the Platform Ownership aggregate.
//
// Aggregate ownership:
//
// PlatformOwnershipAggregate
// ├── PlatformOwnerEntity
// ├── PlatformOwnershipChangeRequestEntity[]
// └── PlatformOwnershipAuditEventEntity[]
//
// Repository boundary:
//
// - PlatformOwnershipAggregate is the unit of persistence.
// - PlatformOwnerEntity is the permanent owner record.
// - Ownership Change Requests are persisted as part of the aggregate.
// - Ownership Audit Events are persisted as part of the aggregate.
// - The platform has one designated primary owner.
// - Cross-aggregate identity references remain opaque public identities.
//
// Responsibilities:
//
// - Initialize the Platform Ownership aggregate.
// - Persist existing Platform Ownership aggregates.
// - Retrieve the complete Platform Ownership aggregate.
// - Retrieve ownership aggregates by their public identifiers.
// - Retrieve ownership aggregates using owner identity references.
// - Retrieve ownership aggregates using change request references.
// - Support existence checks.
// - Support concurrency protection for ownership lifecycle operations.
//
// This interface belongs entirely to the Platform Ownership domain.
//
// It does NOT:
//
// - Depend on Prisma.
// - Depend on ORM/database models.
// - Expose internal persistence identifiers.
// - Resolve Identity records.
// - Authenticate administrators or platform owners.
// - Authorize ownership transfer or recovery.
// - Execute ownership transfer workflows.
// - Execute account or identity management operations.
// - Communicate with external services.
// - Manage infrastructure-level access controls.
//
// Infrastructure implementations are responsible for translating this
// contract into persistence operations.
//
// IMPORTANT:
//
// Cross-aggregate references are represented by dedicated public identity
// value objects:
//
// - PlatformOwnerPublicId
// - PlatformOwnerIdentityPublicId
// - PlatformOwnershipChangeRequestPublicId
//
// The repository contract must not expose persistence IDs.
//
// -----------------------------------------------------------------------------

// -----------------------------------------------------------------------------
// Aggregate
// -----------------------------------------------------------------------------

import type { PlatformOwnershipAggregate } from '../aggregates/platform-ownership.aggregate';

// -----------------------------------------------------------------------------
// Value Objects
// -----------------------------------------------------------------------------

import type { PlatformOwnerPublicId } from '../value-objects/platform-owner-public-id.vo';

import type { PlatformOwnerIdentityPublicId } from '../value-objects/platform-owner-identity-public-id.vo';

import type { PlatformOwnershipChangeRequestPublicId } from '../value-objects/platform-ownership-change-request-public-id.vo';

// =============================================================================
// Repository
// =============================================================================

export interface PlatformOwnershipRepository {
  // ===========================================================================
  // Persistence
  // ===========================================================================

  /**
   * Persists a newly initialized Platform Ownership aggregate.
   *
   * The complete aggregate is the unit of persistence:
   *
   * PlatformOwnershipAggregate
   * ├── PlatformOwnerEntity
   * ├── PlatformOwnershipChangeRequestEntity[]
   * └── PlatformOwnershipAuditEventEntity[]
   *
   * The infrastructure implementation must persist the owner and its
   * initial audit history atomically.
   *
   * The database must enforce the singleton owner constraint.
   *
   * A second primary owner must never be created.
   */
  create(aggregate: PlatformOwnershipAggregate): Promise<void>;

  /**
   * Persists the current state of an existing Platform Ownership aggregate.
   *
   * The owner, ownership change requests and audit events must be
   * synchronized within the same persistence transaction.
   *
   * Existing audit events must remain immutable.
   *
   * New audit events must be appended rather than replacing historical
   * audit records.
   *
   * The aggregate identity determines which persisted aggregate is updated.
   */
  save(aggregate: PlatformOwnershipAggregate): Promise<void>;

  /**
   * Acquires a database-level lock for the singleton Platform Ownership
   * aggregate.
   *
   * Must be called inside the active Prisma Unit of Work before reloading
   * the aggregate and executing a sensitive ownership lifecycle operation.
   *
   * This protects against concurrent ownership initialization, transfer,
   * recovery and other ownership mutations.
   *
   * The infrastructure implementation is responsible for locking the
   * designated singleton owner record.
   */
  lock(): Promise<void>;

  // ===========================================================================
  // Aggregate Retrieval
  // ===========================================================================

  /**
   * Retrieves the complete Platform Ownership aggregate.
   *
   * The platform maintains one designated primary owner.
   *
   * Rehydration must include:
   *
   * - PlatformOwnerEntity
   * - PlatformOwnershipChangeRequestEntity[]
   * - PlatformOwnershipAuditEventEntity[]
   *
   * Audit history must be sufficiently complete to reconstruct the
   * aggregate's recovery lifecycle state.
   *
   * No domain events should be emitted during rehydration.
   *
   * Returns null when ownership has not yet been initialized.
   */
  find(): Promise<PlatformOwnershipAggregate | null>;

  /**
   * Finds the complete Platform Ownership aggregate by its public identifier.
   *
   * The returned aggregate must include all owned change requests and
   * audit events required for domain rehydration.
   *
   * Returns null when no matching aggregate exists.
   */
  findByPublicId(
    publicId: PlatformOwnerPublicId,
  ): Promise<PlatformOwnershipAggregate | null>;

  /**
   * Finds the complete Platform Ownership aggregate using the public
   * identity of its currently designated owner.
   *
   * The identity reference is an opaque cross-aggregate public identity.
   *
   * The infrastructure implementation resolves the public identity to
   * its internal persistence identity when querying Prisma.
   *
   * Returns null when the identity is not the designated platform owner.
   */
  findByOwnerIdentityPublicId(
    identityPublicId: PlatformOwnerIdentityPublicId,
  ): Promise<PlatformOwnershipAggregate | null>;

  /**
   * Finds the complete Platform Ownership aggregate using an ownership
   * change request public identifier.
   *
   * The change request belongs to the Platform Ownership aggregate.
   *
   * The returned aggregate must include its complete owned change request
   * and audit history.
   *
   * Returns null when no matching change request exists.
   */
  findByChangeRequestPublicId(
    changeRequestPublicId: PlatformOwnershipChangeRequestPublicId,
  ): Promise<PlatformOwnershipAggregate | null>;

  // ===========================================================================
  // Existence
  // ===========================================================================

  /**
   * Determines whether Platform Ownership has been initialized.
   *
   * This is an existence-only query and does not require aggregate
   * rehydration.
   */
  exists(): Promise<boolean>;

  /**
   * Determines whether a Platform Ownership aggregate exists by public ID.
   *
   * This is an existence-only query and does not require aggregate
   * rehydration.
   */
  existsByPublicId(publicId: PlatformOwnerPublicId): Promise<boolean>;

  /**
   * Determines whether the supplied identity is currently designated
   * as the platform owner.
   *
   * This is an existence-only query and does not require aggregate
   * rehydration.
   */
  existsByOwnerIdentityPublicId(
    identityPublicId: PlatformOwnerIdentityPublicId,
  ): Promise<boolean>;

  /**
   * Determines whether an ownership change request exists.
   *
   * This supports request lookup and idempotency checks.
   */
  existsByChangeRequestPublicId(
    changeRequestPublicId: PlatformOwnershipChangeRequestPublicId,
  ): Promise<boolean>;
}
