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
 * Emitted when a Role assignment is revoked from an Identity.
 *
 * The IdentityRole aggregate identity is stored in DomainEvent.metadata.
 *
 * The public identities of the Identity, Role, and IdentityRole relationship
 * are included in the payload for downstream consumers.
 */
export class IdentityRoleRevokedEvent extends IdentityDomainEvent {
  // ---------------------------------------------------------------------------
  // Constructor
  // ---------------------------------------------------------------------------

  public constructor(
    aggregateId: string,
    publicId: IdentityRolePublicId,
    identityPublicId: IdentityPublicId,
    rolePublicId: RolePublicId,
    revokedAt: Date,
    revokedByPublicId?: IdentityPublicId,
    reason?: string,
    correlationId = aggregateId,
    causationId?: string,
    eventVersion = 1,
    eventSchemaVersion = '1.0.0',
    restoredMetadata?: EventMetadata,
  ) {
    super(
      aggregateId,
      'IdentityRole',
      'IdentityRoleRevoked',
      correlationId,
      causationId,
      eventVersion,
      eventSchemaVersion,
      restoredMetadata,
    );

    this.publicId = publicId;
    this.identityPublicId = identityPublicId;
    this.rolePublicId = rolePublicId;
    this.revokedByPublicId = revokedByPublicId;
    this.revokedAt = new Date(revokedAt);
    this.reason = reason;

    Object.freeze(this);
  }

  // ---------------------------------------------------------------------------
  // Properties
  // ---------------------------------------------------------------------------

  public readonly publicId: IdentityRolePublicId;

  public readonly identityPublicId: IdentityPublicId;

  public readonly rolePublicId: RolePublicId;

  public readonly revokedByPublicId: IdentityPublicId | undefined;

  public readonly revokedAt: Date;

  public readonly reason: string | undefined;

  // ---------------------------------------------------------------------------
  // Rehydrate
  // ---------------------------------------------------------------------------

  /**
   * Reconstructs a persisted IdentityRoleRevokedEvent.
   *
   * Validates the persisted payload and restores the original event metadata.
   */
  public static rehydrate(
    metadata: EventMetadata,
    payload: Record<string, unknown>,
  ): IdentityRoleRevokedEvent {
    // -------------------------------------------------------------------------
    // Metadata Validation
    // -------------------------------------------------------------------------

    if (!metadata || typeof metadata !== 'object') {
      throw new Error(
        'IdentityRoleRevokedEvent rehydration requires metadata.',
      );
    }

    if (
      metadata.eventName !== 'IdentityRoleRevoked' ||
      metadata.aggregateType !== 'IdentityRole'
    ) {
      throw new Error(
        'Invalid metadata for IdentityRoleRevokedEvent rehydration.',
      );
    }

    if (!Number.isInteger(metadata.eventVersion) || metadata.eventVersion < 1) {
      throw new Error(
        'IdentityRoleRevokedEvent requires a valid event version.',
      );
    }

    if (
      typeof metadata.aggregateId !== 'string' ||
      metadata.aggregateId.trim().length === 0
    ) {
      throw new Error(
        'IdentityRoleRevokedEvent requires a valid aggregate ID.',
      );
    }

    // -------------------------------------------------------------------------
    // Payload Validation
    // -------------------------------------------------------------------------

    if (!payload || typeof payload !== 'object' || Array.isArray(payload)) {
      throw new Error(
        'IdentityRoleRevokedEvent requires a valid object payload.',
      );
    }

    if (
      typeof payload.publicId !== 'string' ||
      payload.publicId.trim().length === 0
    ) {
      throw new Error(
        'IdentityRoleRevokedEvent requires a valid IdentityRole public ID.',
      );
    }

    if (
      typeof payload.identityPublicId !== 'string' ||
      payload.identityPublicId.trim().length === 0
    ) {
      throw new Error(
        'IdentityRoleRevokedEvent requires a valid Identity public ID.',
      );
    }

    if (
      typeof payload.rolePublicId !== 'string' ||
      payload.rolePublicId.trim().length === 0
    ) {
      throw new Error(
        'IdentityRoleRevokedEvent requires a valid Role public ID.',
      );
    }

    if (
      typeof payload.revokedAt !== 'string' ||
      payload.revokedAt.trim().length === 0
    ) {
      throw new Error(
        'IdentityRoleRevokedEvent requires a valid revocation timestamp.',
      );
    }

    if (
      payload.revokedByPublicId !== undefined &&
      (typeof payload.revokedByPublicId !== 'string' ||
        payload.revokedByPublicId.trim().length === 0)
    ) {
      throw new Error(
        'IdentityRoleRevokedEvent contains an invalid revoking Identity public ID.',
      );
    }

    if (payload.reason !== undefined && typeof payload.reason !== 'string') {
      throw new Error(
        'IdentityRoleRevokedEvent contains an invalid revocation reason.',
      );
    }

    // -------------------------------------------------------------------------
    // Public Identity Reconstruction
    // -------------------------------------------------------------------------

    const publicId = new IdentityRolePublicId(payload.publicId);

    const identityPublicId = new IdentityPublicId(payload.identityPublicId);

    const rolePublicId = new RolePublicId(payload.rolePublicId);

    const revokedByPublicId =
      payload.revokedByPublicId !== undefined
        ? new IdentityPublicId(payload.revokedByPublicId)
        : undefined;

    // -------------------------------------------------------------------------
    // Timestamp Reconstruction
    // -------------------------------------------------------------------------

    const revokedAt = new Date(payload.revokedAt);

    if (Number.isNaN(revokedAt.getTime())) {
      throw new Error(
        'IdentityRoleRevokedEvent contains an invalid revocation timestamp.',
      );
    }

    // -------------------------------------------------------------------------
    // Event Reconstruction
    // -------------------------------------------------------------------------

    return new IdentityRoleRevokedEvent(
      metadata.aggregateId,
      publicId,
      identityPublicId,
      rolePublicId,
      revokedAt,
      revokedByPublicId,
      payload.reason,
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

      revokedByPublicId: this.revokedByPublicId?.toString(),

      revokedAt: this.revokedAt.toISOString(),

      reason: this.reason,
    };
  }
}
