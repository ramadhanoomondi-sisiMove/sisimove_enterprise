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
 * Emitted when a Permission assignment is revoked from a Role.
 *
 * The RolePermission aggregate identity is stored in DomainEvent.metadata.
 *
 * The public identities of the Role and Permission are included in the
 * payload because they are the externally meaningful references of the
 * revoked relationship.
 */
export class RolePermissionRevokedEvent extends IdentityDomainEvent {
  // ---------------------------------------------------------------------------
  // Constructor
  // ---------------------------------------------------------------------------

  public constructor(
    aggregateId: string,
    publicId: PublicEntityId,
    roleId: RolePermissionRolePublicId,
    permissionId: RolePermissionPermissionPublicId,
    revokedAt: Date,
    correlationId: string,
    causationId?: string,
    eventVersion = 1,
    eventSchemaVersion = '1.0.0',
    restoredMetadata?: EventMetadata,
  ) {
    super(
      aggregateId,
      'RolePermission',
      'RolePermissionRevoked',
      correlationId,
      causationId,
      eventVersion,
      eventSchemaVersion,
      restoredMetadata,
    );

    this.publicId = publicId;
    this.roleId = roleId;
    this.permissionId = permissionId;
    this.revokedAt = new Date(revokedAt);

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
   * Public identity of the Role from which the Permission was revoked.
   */
  public readonly roleId: RolePermissionRolePublicId;

  /**
   * Public identity of the Permission that was revoked.
   */
  public readonly permissionId: RolePermissionPermissionPublicId;

  /**
   * Timestamp at which the Permission assignment was revoked.
   */
  public readonly revokedAt: Date;

  // ---------------------------------------------------------------------------
  // Rehydrate
  // ---------------------------------------------------------------------------

  /**
   * Reconstructs a persisted RolePermissionRevokedEvent.
   *
   * Validates the persisted payload and restores the original event metadata.
   */
  public static rehydrate(
    metadata: EventMetadata,
    payload: Record<string, unknown>,
  ): RolePermissionRevokedEvent {
    // -------------------------------------------------------------------------
    // Metadata Validation
    // -------------------------------------------------------------------------

    if (!metadata || typeof metadata !== 'object') {
      throw new Error(
        'RolePermissionRevokedEvent rehydration requires metadata.',
      );
    }

    if (
      metadata.eventName !== 'RolePermissionRevoked' ||
      metadata.aggregateType !== 'RolePermission'
    ) {
      throw new Error(
        'Invalid metadata for RolePermissionRevokedEvent rehydration.',
      );
    }

    if (!Number.isInteger(metadata.eventVersion) || metadata.eventVersion < 1) {
      throw new Error(
        'RolePermissionRevokedEvent requires a valid event version.',
      );
    }

    if (
      typeof metadata.aggregateId !== 'string' ||
      metadata.aggregateId.trim().length === 0
    ) {
      throw new Error(
        'RolePermissionRevokedEvent requires a valid aggregate ID.',
      );
    }

    // -------------------------------------------------------------------------
    // Payload Validation
    // -------------------------------------------------------------------------

    if (!payload || typeof payload !== 'object' || Array.isArray(payload)) {
      throw new Error(
        'RolePermissionRevokedEvent requires a valid object payload.',
      );
    }

    if (
      typeof payload.publicId !== 'string' ||
      payload.publicId.trim().length === 0
    ) {
      throw new Error(
        'RolePermissionRevokedEvent requires a valid RolePermission public ID.',
      );
    }

    if (
      typeof payload.roleId !== 'string' ||
      payload.roleId.trim().length === 0
    ) {
      throw new Error(
        'RolePermissionRevokedEvent requires a valid Role public ID.',
      );
    }

    if (
      typeof payload.permissionId !== 'string' ||
      payload.permissionId.trim().length === 0
    ) {
      throw new Error(
        'RolePermissionRevokedEvent requires a valid Permission public ID.',
      );
    }

    if (
      typeof payload.revokedAt !== 'string' &&
      !(payload.revokedAt instanceof Date)
    ) {
      throw new Error(
        'RolePermissionRevokedEvent requires a valid revocation timestamp.',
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

    const revokedAt = new Date(payload.revokedAt);

    if (Number.isNaN(revokedAt.getTime())) {
      throw new Error(
        'RolePermissionRevokedEvent contains an invalid revocation timestamp.',
      );
    }

    // -------------------------------------------------------------------------
    // Event Reconstruction
    // -------------------------------------------------------------------------

    return new RolePermissionRevokedEvent(
      metadata.aggregateId,
      publicId,
      roleId,
      permissionId,
      revokedAt,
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

      revokedAt: this.revokedAt,
    };
  }
}
