import type { EventMetadata } from '../../../../foundation/kernel/domain/domain-event';

// -----------------------------------------------------------------------------
// Foundation
// -----------------------------------------------------------------------------

import { PublicEntityId } from '../../../../foundation/kernel/domain/public-entity-id';

// -----------------------------------------------------------------------------
// Identity
// -----------------------------------------------------------------------------

import { IdentityDomainEvent } from './identity-domain.event';

// -----------------------------------------------------------------------------
// Value Objects
// -----------------------------------------------------------------------------

import {
  RolePermissionRolePublicId,
  RolePermissionPermissionPublicId,
} from '../value-objects';

// -----------------------------------------------------------------------------
// Event
// -----------------------------------------------------------------------------

/**
 * Emitted when a Permission is assigned to a Role.
 *
 * The RolePermission aggregate identity is stored in DomainEvent.metadata.
 *
 * The public identities of the Role and Permission are included in the payload
 * because they are the externally meaningful references of the relationship.
 */
export class RolePermissionAssignedEvent extends IdentityDomainEvent {
  // ---------------------------------------------------------------------------
  // Constructor
  // ---------------------------------------------------------------------------

  public constructor(
    aggregateId: string,
    publicId: PublicEntityId,
    roleId: RolePermissionRolePublicId,
    permissionId: RolePermissionPermissionPublicId,
    assignedAt: Date,
    correlationId: string,
    causationId?: string,
    eventVersion = 1,
    eventSchemaVersion = '1.0.0',
    restoredMetadata?: EventMetadata,
  ) {
    super(
      aggregateId,
      'RolePermission',
      'RolePermissionAssigned',
      correlationId,
      causationId,
      eventVersion,
      eventSchemaVersion,
      restoredMetadata,
    );

    this.publicId = publicId;
    this.roleId = roleId;
    this.permissionId = permissionId;
    this.assignedAt = new Date(assignedAt);

    Object.freeze(this);
  }

  // ---------------------------------------------------------------------------
  // Properties
  // ---------------------------------------------------------------------------

  /**
   * Public identity of the RolePermission assignment.
   */
  public readonly publicId: PublicEntityId;

  /**
   * Public identity of the Role receiving the Permission.
   */
  public readonly roleId: RolePermissionRolePublicId;

  /**
   * Public identity of the Permission assigned to the Role.
   */
  public readonly permissionId: RolePermissionPermissionPublicId;

  /**
   * Timestamp at which the Permission was assigned to the Role.
   */
  public readonly assignedAt: Date;

  // ---------------------------------------------------------------------------
  // Rehydrate
  // ---------------------------------------------------------------------------

  /**
   * Reconstructs a persisted RolePermissionAssignedEvent.
   *
   * Validates the persisted payload and restores the original event metadata.
   */
  public static rehydrate(
    metadata: EventMetadata,
    payload: Record<string, unknown>,
  ): RolePermissionAssignedEvent {
    // -------------------------------------------------------------------------
    // Metadata Validation
    // -------------------------------------------------------------------------

    if (!metadata || typeof metadata !== 'object') {
      throw new Error(
        'RolePermissionAssignedEvent rehydration requires metadata.',
      );
    }

    if (
      metadata.eventName !== 'RolePermissionAssigned' ||
      metadata.aggregateType !== 'RolePermission'
    ) {
      throw new Error(
        'Invalid metadata for RolePermissionAssignedEvent rehydration.',
      );
    }

    if (!Number.isInteger(metadata.eventVersion) || metadata.eventVersion < 1) {
      throw new Error(
        'RolePermissionAssignedEvent requires a valid event version.',
      );
    }

    if (
      typeof metadata.aggregateId !== 'string' ||
      metadata.aggregateId.trim().length === 0
    ) {
      throw new Error(
        'RolePermissionAssignedEvent requires a valid aggregate ID.',
      );
    }

    // -------------------------------------------------------------------------
    // Payload Validation
    // -------------------------------------------------------------------------

    if (!payload || typeof payload !== 'object' || Array.isArray(payload)) {
      throw new Error(
        'RolePermissionAssignedEvent requires a valid object payload.',
      );
    }

    if (
      typeof payload.publicId !== 'string' ||
      payload.publicId.trim().length === 0
    ) {
      throw new Error(
        'RolePermissionAssignedEvent requires a valid RolePermission public ID.',
      );
    }

    if (
      typeof payload.roleId !== 'string' ||
      payload.roleId.trim().length === 0
    ) {
      throw new Error(
        'RolePermissionAssignedEvent requires a valid Role public ID.',
      );
    }

    if (
      typeof payload.permissionId !== 'string' ||
      payload.permissionId.trim().length === 0
    ) {
      throw new Error(
        'RolePermissionAssignedEvent requires a valid Permission public ID.',
      );
    }

    if (
      typeof payload.assignedAt !== 'string' &&
      !(payload.assignedAt instanceof Date)
    ) {
      throw new Error(
        'RolePermissionAssignedEvent requires a valid assignment timestamp.',
      );
    }

    // -------------------------------------------------------------------------
    // Public Identity Reconstruction
    // -------------------------------------------------------------------------

    const publicId = new PublicEntityId(payload.publicId);

    const roleId = new RolePermissionRolePublicId(payload.roleId);

    const permissionId = new RolePermissionPermissionPublicId(
      payload.permissionId,
    );

    // -------------------------------------------------------------------------
    // Timestamp Reconstruction
    // -------------------------------------------------------------------------

    const assignedAt = new Date(payload.assignedAt);

    if (Number.isNaN(assignedAt.getTime())) {
      throw new Error(
        'RolePermissionAssignedEvent contains an invalid assignment timestamp.',
      );
    }

    // -------------------------------------------------------------------------
    // Event Reconstruction
    // -------------------------------------------------------------------------

    return new RolePermissionAssignedEvent(
      metadata.aggregateId,
      publicId,
      roleId,
      permissionId,
      assignedAt,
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

      roleId: this.roleId.toString(),

      permissionId: this.permissionId.toString(),

      assignedAt: this.assignedAt,
    };
  }
}
