import type { EventMetadata } from '../../../../foundation/kernel/domain/domain-event';

// -----------------------------------------------------------------------------
// Identity
// -----------------------------------------------------------------------------

import { IdentityDomainEvent } from './identity-domain.event';

// -----------------------------------------------------------------------------
// Value Objects
// -----------------------------------------------------------------------------

import {
  IdentityPublicId,
  IdentityRolePublicId,
  RolePublicId,
} from '../value-objects';

// -----------------------------------------------------------------------------
// Event
// -----------------------------------------------------------------------------

/**
 * Emitted when a Role is assigned to an Identity.
 *
 * The IdentityRole aggregate identity is stored in DomainEvent.metadata.
 *
 * The public identities of the Identity, Role, and IdentityRole relationship
 * are included in the payload for downstream consumers.
 */
export class IdentityRoleAssignedEvent extends IdentityDomainEvent {
  // ---------------------------------------------------------------------------
  // Constructor
  // ---------------------------------------------------------------------------

  public constructor(
    aggregateId: string,
    publicId: IdentityRolePublicId,
    identityPublicId: IdentityPublicId,
    rolePublicId: RolePublicId,
    assignedAt: Date,
    assignedByPublicId?: IdentityPublicId,
    expiresAt?: Date,
    correlationId = aggregateId,
    causationId?: string,
    eventVersion = 1,
    eventSchemaVersion = '1.0.0',
    restoredMetadata?: EventMetadata,
  ) {
    super(
      aggregateId,
      'IdentityRole',
      'IdentityRoleAssigned',
      correlationId,
      causationId,
      eventVersion,
      eventSchemaVersion,
      restoredMetadata,
    );

    this.publicId = publicId;
    this.identityPublicId = identityPublicId;
    this.rolePublicId = rolePublicId;
    this.assignedByPublicId = assignedByPublicId;
    this.assignedAt = new Date(assignedAt);
    this.expiresAt = expiresAt !== undefined ? new Date(expiresAt) : undefined;

    Object.freeze(this);
  }

  // ---------------------------------------------------------------------------
  // Properties
  // ---------------------------------------------------------------------------

  public readonly publicId: IdentityRolePublicId;

  public readonly identityPublicId: IdentityPublicId;

  public readonly rolePublicId: RolePublicId;

  public readonly assignedByPublicId: IdentityPublicId | undefined;

  public readonly assignedAt: Date;

  public readonly expiresAt: Date | undefined;

  // ---------------------------------------------------------------------------
  // Rehydrate
  // ---------------------------------------------------------------------------

  /**
   * Reconstructs a persisted IdentityRoleAssignedEvent.
   *
   * Validates the persisted payload and restores the original event metadata.
   */
  public static rehydrate(
    metadata: EventMetadata,
    payload: Record<string, unknown>,
  ): IdentityRoleAssignedEvent {
    // -------------------------------------------------------------------------
    // Metadata Validation
    // -------------------------------------------------------------------------

    if (!metadata || typeof metadata !== 'object') {
      throw new Error(
        'IdentityRoleAssignedEvent rehydration requires metadata.',
      );
    }

    if (
      metadata.eventName !== 'IdentityRoleAssigned' ||
      metadata.aggregateType !== 'IdentityRole'
    ) {
      throw new Error(
        'Invalid metadata for IdentityRoleAssignedEvent rehydration.',
      );
    }

    if (!Number.isInteger(metadata.eventVersion) || metadata.eventVersion < 1) {
      throw new Error(
        'IdentityRoleAssignedEvent requires a valid event version.',
      );
    }

    if (
      typeof metadata.aggregateId !== 'string' ||
      metadata.aggregateId.trim().length === 0
    ) {
      throw new Error(
        'IdentityRoleAssignedEvent requires a valid aggregate ID.',
      );
    }

    // -------------------------------------------------------------------------
    // Payload Validation
    // -------------------------------------------------------------------------

    if (!payload || typeof payload !== 'object' || Array.isArray(payload)) {
      throw new Error(
        'IdentityRoleAssignedEvent requires a valid object payload.',
      );
    }

    if (
      typeof payload.publicId !== 'string' ||
      payload.publicId.trim().length === 0
    ) {
      throw new Error(
        'IdentityRoleAssignedEvent requires a valid IdentityRole public ID.',
      );
    }

    if (
      typeof payload.identityPublicId !== 'string' ||
      payload.identityPublicId.trim().length === 0
    ) {
      throw new Error(
        'IdentityRoleAssignedEvent requires a valid Identity public ID.',
      );
    }

    if (
      typeof payload.rolePublicId !== 'string' ||
      payload.rolePublicId.trim().length === 0
    ) {
      throw new Error(
        'IdentityRoleAssignedEvent requires a valid Role public ID.',
      );
    }

    if (
      typeof payload.assignedAt !== 'string' ||
      payload.assignedAt.trim().length === 0
    ) {
      throw new Error(
        'IdentityRoleAssignedEvent requires a valid assignment timestamp.',
      );
    }

    if (
      payload.assignedByPublicId !== undefined &&
      (typeof payload.assignedByPublicId !== 'string' ||
        payload.assignedByPublicId.trim().length === 0)
    ) {
      throw new Error(
        'IdentityRoleAssignedEvent contains an invalid assigning Identity public ID.',
      );
    }

    if (
      payload.expiresAt !== undefined &&
      (typeof payload.expiresAt !== 'string' ||
        payload.expiresAt.trim().length === 0)
    ) {
      throw new Error(
        'IdentityRoleAssignedEvent contains an invalid expiry timestamp.',
      );
    }

    // -------------------------------------------------------------------------
    // Public Identity Reconstruction
    // -------------------------------------------------------------------------

    const publicId = new IdentityRolePublicId(payload.publicId);

    const identityPublicId = new IdentityPublicId(payload.identityPublicId);

    const rolePublicId = new RolePublicId(payload.rolePublicId);

    const assignedByPublicId =
      payload.assignedByPublicId !== undefined
        ? new IdentityPublicId(payload.assignedByPublicId)
        : undefined;

    // -------------------------------------------------------------------------
    // Timestamp Reconstruction
    // -------------------------------------------------------------------------

    const assignedAt = new Date(payload.assignedAt);

    if (Number.isNaN(assignedAt.getTime())) {
      throw new Error(
        'IdentityRoleAssignedEvent contains an invalid assignment timestamp.',
      );
    }

    const expiresAt =
      payload.expiresAt !== undefined ? new Date(payload.expiresAt) : undefined;

    if (expiresAt !== undefined && Number.isNaN(expiresAt.getTime())) {
      throw new Error(
        'IdentityRoleAssignedEvent contains an invalid expiry timestamp.',
      );
    }

    // -------------------------------------------------------------------------
    // Event Reconstruction
    // -------------------------------------------------------------------------

    return new IdentityRoleAssignedEvent(
      metadata.aggregateId,
      publicId,
      identityPublicId,
      rolePublicId,
      assignedAt,
      assignedByPublicId,
      expiresAt,
      metadata.correlationId ?? metadata.aggregateId,
      metadata.causationId,
      metadata.eventVersion,
      metadata.eventSchemaVersion,
      metadata,
    );
  }

  // ---------------------------------------------------------------------------
  // Payload
  // ---------------------------------------------------------------------------

  protected override getPayload(): Record<string, unknown> {
    return {
      ...this.getBasePayload(),

      publicId: this.publicId.toString(),

      identityPublicId: this.identityPublicId.toString(),

      rolePublicId: this.rolePublicId.toString(),

      assignedByPublicId: this.assignedByPublicId?.toString(),

      assignedAt: this.assignedAt.toISOString(),

      expiresAt: this.expiresAt?.toISOString(),
    };
  }
}
