// -----------------------------------------------------------------------------
// sisiMove — Platform Ownership REST Response Mapper
// -----------------------------------------------------------------------------
//
// Maps Platform Ownership domain objects into REST response representations.
//
// Aggregate boundary:
//
// PlatformOwnershipAggregate
// ├── PlatformOwnerEntity
// ├── PlatformOwnershipChangeRequestEntity[]
// └── PlatformOwnershipAuditEventEntity[]
//
// IMPORTANT:
//
// - PlatformOwnerEntity is the aggregate root entity.
// - Ownership change requests belong to the Platform Ownership aggregate.
// - Ownership audit events belong to the Platform Ownership aggregate.
// - Complete aggregate responses are mapped through the aggregate.
// - Domain entities, aggregate roots, internal Entity IDs and Value Objects
//   are never exposed directly through the REST boundary.
// - Value Objects are converted into their primitive representations.
// - Cross-aggregate Identity references remain opaque public identifiers.
//
// RESPONSE REPRESENTATION:
//
// - Public identifiers are returned as strings.
// - Lifecycle statuses and event types are returned as strings.
// - Dates are returned as ISO 8601 strings.
// - Optional properties are omitted when their domain value is undefined.
// - Metadata is returned as structured JSON-compatible data.
//
// This mapper does NOT:
//
// - Execute ownership operations.
// - Authorize ownership changes.
// - Resolve Identity records.
// - Load other aggregates.
// - Access Prisma or repositories.
// - Mutate domain entities.
// - Persist anything.
//
// exactOptionalPropertyTypes:
//
// Optional response properties are conditionally assigned.
// They are never explicitly assigned undefined.
//
// -----------------------------------------------------------------------------

// =============================================================================
// Aggregate
// =============================================================================

import type { PlatformOwnershipAggregate } from '../../../domain/aggregates/platform-ownership.aggregate';

// =============================================================================
// Entities
// =============================================================================

import type { PlatformOwnerEntity } from '../../../domain/entities/platform-owner.entity';

import type { PlatformOwnershipChangeRequestEntity } from '../../../domain/entities/platform-ownership-change-request.entity';

import type { PlatformOwnershipAuditEventEntity } from '../../../domain/entities/platform-ownership-audit-event.entity';

// =============================================================================
// Response Types
// =============================================================================

/**
 * REST representation of the complete Platform Ownership aggregate.
 *
 * The response contains:
 *
 * - The designated Platform Owner.
 * - Ownership change request history.
 * - Append-only ownership audit history.
 */
export interface PlatformOwnershipResponse {
  // ===========================================================================
  // Designated Owner
  // ===========================================================================

  /**
   * Current designated SisiMove Platform Owner.
   */
  owner: PlatformOwnerResponse;

  // ===========================================================================
  // Ownership Change Requests
  // ===========================================================================

  /**
   * Ownership change requests owned by the aggregate.
   */
  changeRequests: PlatformOwnershipChangeRequestResponse[];

  // ===========================================================================
  // Audit History
  // ===========================================================================

  /**
   * Append-only ownership audit events owned by the aggregate.
   */
  auditEvents: PlatformOwnershipAuditEventResponse[];
}

/**
 * REST representation of the designated Platform Owner.
 */
export interface PlatformOwnerResponse {
  // ===========================================================================
  // Identity
  // ===========================================================================

  /**
   * Public identity of the Platform Owner record.
   */
  publicId: string;

  /**
   * Identity public identifier of the designated Platform Owner.
   *
   * This is an opaque reference to the Identity domain.
   */
  ownerIdentityPublicId: string;

  // ===========================================================================
  // Appointment
  // ===========================================================================

  /**
   * Date and time the designated owner was appointed.
   */
  appointedAt: string;

  /**
   * Identity public identifier of the appointing actor.
   *
   * Omitted when initial provisioning was performed without an identified
   * appointing actor.
   */
  appointedByIdentityPublicId?: string;

  // ===========================================================================
  // Ownership Version
  // ===========================================================================

  /**
   * Optimistic concurrency version of the Platform Owner record.
   */
  version: number;

  // ===========================================================================
  // Audit
  // ===========================================================================

  /**
   * Platform Owner record creation timestamp.
   */
  createdAt: string;

  /**
   * Platform Owner record last-update timestamp.
   */
  updatedAt: string;
}

/**
 * REST representation of a Platform Ownership Change Request.
 */
export interface PlatformOwnershipChangeRequestResponse {
  // ===========================================================================
  // Identity
  // ===========================================================================

  /**
   * Public identity of the ownership change request.
   */
  publicId: string;

  // ===========================================================================
  // Ownership Snapshots
  // ===========================================================================

  /**
   * Identity public identifier of the designated owner when the request
   * was created.
   */
  currentOwnerIdentityPublicId: string;

  /**
   * Identity public identifier of the proposed replacement owner.
   */
  proposedOwnerIdentityPublicId: string;

  // ===========================================================================
  // Request Information
  // ===========================================================================

  /**
   * Identity public identifier of the actor who requested the change.
   */
  requestedByIdentityPublicId: string;

  /**
   * Reason for requesting the ownership change.
   */
  reason: string;

  /**
   * Additional structured request metadata.
   *
   * Omitted when no metadata was supplied.
   */
  metadata?: Record<string, unknown>;

  // ===========================================================================
  // Lifecycle
  // ===========================================================================

  /**
   * Current ownership change request status.
   *
   * Supported values:
   *
   * - PENDING
   * - APPROVED
   * - REJECTED
   * - CANCELLED
   * - EXPIRED
   * - COMPLETED
   */
  status: string;

  // ===========================================================================
  // Review
  // ===========================================================================

  /**
   * Identity public identifier of the actor who reviewed the request.
   */
  reviewedByIdentityPublicId?: string;

  /**
   * Date and time the request was reviewed.
   */
  reviewedAt?: string;

  /**
   * Explanation recorded when the request was rejected.
   */
  rejectionReason?: string;

  // ===========================================================================
  // Expiration
  // ===========================================================================

  /**
   * Date and time after which the request can no longer be completed.
   */
  expiresAt?: string;

  // ===========================================================================
  // Completion
  // ===========================================================================

  /**
   * Date and time the ownership transfer was completed.
   */
  completedAt?: string;

  // ===========================================================================
  // Audit
  // ===========================================================================

  /**
   * Request creation timestamp.
   */
  createdAt: string;

  /**
   * Request last-update timestamp.
   */
  updatedAt: string;
}

/**
 * REST representation of an append-only Platform Ownership Audit Event.
 */
export interface PlatformOwnershipAuditEventResponse {
  // ===========================================================================
  // Identity
  // ===========================================================================

  /**
   * Public identity of the audit event.
   */
  publicId: string;

  // ===========================================================================
  // Event
  // ===========================================================================

  /**
   * Ownership audit event type.
   *
   * Supported values:
   *
   * - OWNER_INITIALIZED
   * - OWNER_IDENTITY_UPDATED
   * - OWNERSHIP_CHANGE_REQUESTED
   * - OWNERSHIP_CHANGE_APPROVED
   * - OWNERSHIP_CHANGE_REJECTED
   * - OWNERSHIP_CHANGE_CANCELLED
   * - OWNERSHIP_TRANSFER_COMPLETED
   * - OWNERSHIP_RECOVERY_INITIATED
   * - OWNERSHIP_RECOVERY_COMPLETED
   * - OWNERSHIP_PROTECTION_VIOLATION
   */
  type: string;

  // ===========================================================================
  // Actor
  // ===========================================================================

  /**
   * Identity public identifier of the actor responsible for the event.
   *
   * Omitted when the event has no identified actor.
   */
  actorIdentityPublicId?: string;

  // ===========================================================================
  // Ownership Snapshot
  // ===========================================================================

  /**
   * Previous owner Identity public identifier.
   */
  previousOwnerIdentityPublicId?: string;

  /**
   * New owner Identity public identifier.
   */
  newOwnerIdentityPublicId?: string;

  // ===========================================================================
  // Change Request
  // ===========================================================================

  /**
   * Associated ownership change request public identifier.
   */
  changeRequestPublicId?: string;

  // ===========================================================================
  // Reason
  // ===========================================================================

  /**
   * Reason associated with the audit event.
   */
  reason?: string;

  // ===========================================================================
  // Metadata
  // ===========================================================================

  /**
   * Additional structured audit information.
   */
  metadata?: Record<string, unknown>;

  // ===========================================================================
  // Audit Timestamp
  // ===========================================================================

  /**
   * Date and time the audit event was recorded.
   */
  createdAt: string;
}

// =============================================================================
// Mapper
// =============================================================================

/**
 * Maps Platform Ownership domain objects into REST response objects.
 *
 * Preferred usage:
 *
 *     PlatformOwnershipResponseMapper.toResponse(aggregate)
 *
 * for complete aggregate responses.
 *
 * Individual mapping methods are also available for dedicated queries
 * that return a single entity or a collection of entities.
 *
 * The mapper never exposes internal Entity IDs or domain Value Objects.
 */
export class PlatformOwnershipResponseMapper {
  // ===========================================================================
  // Aggregate -> Response
  // ===========================================================================

  /**
   * Maps a complete Platform Ownership aggregate.
   *
   * The aggregate root, its ownership change requests and its audit events
   * are mapped together.
   *
   * This is the preferred mapper for Platform Ownership detail responses.
   *
   * The aggregate is never mutated.
   */
  public static toResponse(
    aggregate: PlatformOwnershipAggregate,
  ): PlatformOwnershipResponse {
    return {
      // -----------------------------------------------------------------------
      // Designated Owner
      // -----------------------------------------------------------------------

      owner: this.ownerFromEntity(aggregate.owner),

      // -----------------------------------------------------------------------
      // Ownership Change Requests
      // -----------------------------------------------------------------------

      changeRequests: this.changeRequestsFromEntities(aggregate.changeRequests),

      // -----------------------------------------------------------------------
      // Audit History
      // -----------------------------------------------------------------------

      auditEvents: this.auditEventsFromEntities(aggregate.auditEvents),
    };
  }

  // ===========================================================================
  // Owner Entity -> Response
  // ===========================================================================

  /**
   * Maps the designated Platform Owner entity.
   *
   * Internal Entity IDs are deliberately excluded.
   */
  public static ownerFromEntity(
    owner: PlatformOwnerEntity,
  ): PlatformOwnerResponse {
    const response: PlatformOwnerResponse = {
      // -----------------------------------------------------------------------
      // Identity
      // -----------------------------------------------------------------------

      publicId: owner.publicId.value,

      ownerIdentityPublicId: owner.ownerIdentityPublicId.value,

      // -----------------------------------------------------------------------
      // Appointment
      // -----------------------------------------------------------------------

      appointedAt: owner.appointedAt.toISOString(),

      // -----------------------------------------------------------------------
      // Ownership Version
      // -----------------------------------------------------------------------

      version: owner.version,

      // -----------------------------------------------------------------------
      // Audit
      // -----------------------------------------------------------------------

      createdAt: owner.createdAt.toISOString(),

      updatedAt: owner.updatedAt.toISOString(),
    };

    // -------------------------------------------------------------------------
    // Appointing Actor
    // -------------------------------------------------------------------------

    if (owner.appointedByIdentityPublicId !== undefined) {
      response.appointedByIdentityPublicId =
        owner.appointedByIdentityPublicId.value;
    }

    return response;
  }

  // ===========================================================================
  // Change Request Entity -> Response
  // ===========================================================================

  /**
   * Maps an ownership change request entity.
   *
   * All lifecycle information is converted into REST-safe primitive values.
   *
   * Optional properties are only included when the entity contains them.
   */
  public static changeRequestFromEntity(
    request: PlatformOwnershipChangeRequestEntity,
  ): PlatformOwnershipChangeRequestResponse {
    const response: PlatformOwnershipChangeRequestResponse = {
      // -----------------------------------------------------------------------
      // Identity
      // -----------------------------------------------------------------------

      publicId: request.publicId.value,

      // -----------------------------------------------------------------------
      // Ownership Snapshots
      // -----------------------------------------------------------------------

      currentOwnerIdentityPublicId: request.currentOwnerIdentityPublicId.value,

      proposedOwnerIdentityPublicId:
        request.proposedOwnerIdentityPublicId.value,

      // -----------------------------------------------------------------------
      // Request Information
      // -----------------------------------------------------------------------

      requestedByIdentityPublicId: request.requestedByIdentityPublicId.value,

      reason: request.reason.toString(),

      // -----------------------------------------------------------------------
      // Lifecycle
      // -----------------------------------------------------------------------

      status: request.status.value,

      // -----------------------------------------------------------------------
      // Audit
      // -----------------------------------------------------------------------

      createdAt: request.createdAt.toISOString(),

      updatedAt: request.updatedAt.toISOString(),
    };

    // -------------------------------------------------------------------------
    // Metadata
    // -------------------------------------------------------------------------

    const metadata = request.metadata;

    if (metadata !== undefined) {
      response.metadata = metadata;
    }

    // -------------------------------------------------------------------------
    // Review
    // -------------------------------------------------------------------------

    if (request.reviewedByIdentityPublicId !== undefined) {
      response.reviewedByIdentityPublicId =
        request.reviewedByIdentityPublicId.value;
    }

    if (request.reviewedAt !== undefined) {
      response.reviewedAt = request.reviewedAt.toISOString();
    }

    if (request.rejectionReason !== undefined) {
      response.rejectionReason = request.rejectionReason;
    }

    // -------------------------------------------------------------------------
    // Expiration
    // -------------------------------------------------------------------------

    if (request.expiresAt !== undefined) {
      response.expiresAt = request.expiresAt.toISOString();
    }

    // -------------------------------------------------------------------------
    // Completion
    // -------------------------------------------------------------------------

    if (request.completedAt !== undefined) {
      response.completedAt = request.completedAt.toISOString();
    }

    return response;
  }

  // ===========================================================================
  // Audit Event Entity -> Response
  // ===========================================================================

  /**
   * Maps an append-only ownership audit event.
   *
   * Internal Entity IDs are deliberately excluded.
   *
   * The entity is not modified by this operation.
   */
  public static auditEventFromEntity(
    event: PlatformOwnershipAuditEventEntity,
  ): PlatformOwnershipAuditEventResponse {
    const response: PlatformOwnershipAuditEventResponse = {
      // -----------------------------------------------------------------------
      // Identity
      // -----------------------------------------------------------------------

      publicId: event.publicId.value,

      // -----------------------------------------------------------------------
      // Event
      // -----------------------------------------------------------------------

      type: event.type.value,

      // -----------------------------------------------------------------------
      // Audit Timestamp
      // -----------------------------------------------------------------------

      createdAt: event.createdAt.toISOString(),
    };

    // -------------------------------------------------------------------------
    // Actor
    // -------------------------------------------------------------------------

    if (event.actorIdentityPublicId !== undefined) {
      response.actorIdentityPublicId = event.actorIdentityPublicId.value;
    }

    // -------------------------------------------------------------------------
    // Ownership Snapshot
    // -------------------------------------------------------------------------

    if (event.previousOwnerIdentityPublicId !== undefined) {
      response.previousOwnerIdentityPublicId =
        event.previousOwnerIdentityPublicId.value;
    }

    if (event.newOwnerIdentityPublicId !== undefined) {
      response.newOwnerIdentityPublicId = event.newOwnerIdentityPublicId.value;
    }

    // -------------------------------------------------------------------------
    // Change Request
    // -------------------------------------------------------------------------

    if (event.changeRequestPublicId !== undefined) {
      response.changeRequestPublicId = event.changeRequestPublicId.value;
    }

    // -------------------------------------------------------------------------
    // Reason
    // -------------------------------------------------------------------------

    if (event.reason !== undefined) {
      response.reason = event.reason.toString();
    }

    // -------------------------------------------------------------------------
    // Metadata
    // -------------------------------------------------------------------------

    const metadata = event.metadata;

    if (metadata !== undefined) {
      response.metadata = metadata;
    }

    return response;
  }

  // ===========================================================================
  // Aggregate Collection
  // ===========================================================================

  /**
   * Maps a collection of Platform Ownership aggregates.
   */
  public static fromAggregates(
    aggregates: readonly PlatformOwnershipAggregate[],
  ): PlatformOwnershipResponse[] {
    return aggregates.map((aggregate) => this.toResponse(aggregate));
  }

  // ===========================================================================
  // Change Request Collection
  // ===========================================================================

  /**
   * Maps a collection of ownership change request entities.
   *
   * Useful for dedicated ownership change request list responses.
   */
  public static changeRequestsFromEntities(
    requests: readonly PlatformOwnershipChangeRequestEntity[],
  ): PlatformOwnershipChangeRequestResponse[] {
    return requests.map((request) => this.changeRequestFromEntity(request));
  }

  // ===========================================================================
  // Audit Event Collection
  // ===========================================================================

  /**
   * Maps a collection of append-only ownership audit events.
   *
   * Useful for dedicated ownership audit history responses.
   */
  public static auditEventsFromEntities(
    events: readonly PlatformOwnershipAuditEventEntity[],
  ): PlatformOwnershipAuditEventResponse[] {
    return events.map((event) => this.auditEventFromEntity(event));
  }
}

// -----------------------------------------------------------------------------
// Default Export
// -----------------------------------------------------------------------------

export default PlatformOwnershipResponseMapper;
