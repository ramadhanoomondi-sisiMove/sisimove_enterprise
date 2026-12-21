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

import { RoleCode } from '../value-objects/role-code.vo';

// =============================================================================
// Event
// =============================================================================

/**
 * Emitted when a Role becomes active.
 *
 * The RoleCode remains a domain value object within the event and is
 * serialized to a string in the event payload.
 */
export class RoleActivatedEvent extends IdentityDomainEvent {
  // ===========================================================================
  // Constructor
  // ===========================================================================

  public constructor(
    aggregateId: string,
    publicId: PublicEntityId,
    code: RoleCode,
    activatedAt: Date,
    correlationId: string,
    causationId?: string,
    eventVersion = 1,
    eventSchemaVersion = '1.0.0',
    restoredMetadata?: EventMetadata,
  ) {
    super(
      aggregateId,
      'Role',
      'RoleActivated',
      correlationId,
      causationId,
      eventVersion,
      eventSchemaVersion,
      restoredMetadata,
    );

    this.publicId = publicId;
    this.code = code;
    this.activatedAt = new Date(activatedAt);

    Object.freeze(this);
  }

  // ===========================================================================
  // Properties
  // ===========================================================================

  /**
   * Public identity of the Role.
   */
  public readonly publicId: PublicEntityId;

  /**
   * Stable machine-readable Role code.
   */
  public readonly code: RoleCode;

  /**
   * Timestamp at which the Role was activated.
   */
  public readonly activatedAt: Date;

  // ===========================================================================
  // Rehydrate
  // ===========================================================================

  /**
   * Reconstructs a persisted RoleActivatedEvent.
   *
   * Validates the persisted payload and restores the original event metadata.
   */
  public static rehydrate(
    metadata: EventMetadata,
    payload: Record<string, unknown>,
  ): RoleActivatedEvent {
    // -------------------------------------------------------------------------
    // Metadata Validation
    // -------------------------------------------------------------------------

    if (!metadata || typeof metadata !== 'object') {
      throw new Error('RoleActivatedEvent rehydration requires metadata.');
    }

    if (
      metadata.eventName !== 'RoleActivated' ||
      metadata.aggregateType !== 'Role'
    ) {
      throw new Error('Invalid metadata for RoleActivatedEvent rehydration.');
    }

    if (!Number.isInteger(metadata.eventVersion) || metadata.eventVersion < 1) {
      throw new Error('RoleActivatedEvent requires a valid event version.');
    }

    if (
      typeof metadata.aggregateId !== 'string' ||
      metadata.aggregateId.trim().length === 0
    ) {
      throw new Error('RoleActivatedEvent requires a valid aggregate ID.');
    }

    // -------------------------------------------------------------------------
    // Payload Validation
    // -------------------------------------------------------------------------

    if (!payload || typeof payload !== 'object' || Array.isArray(payload)) {
      throw new Error('RoleActivatedEvent requires a valid object payload.');
    }

    if (
      typeof payload.publicId !== 'string' ||
      payload.publicId.trim().length === 0
    ) {
      throw new Error('RoleActivatedEvent requires a valid Role public ID.');
    }

    if (typeof payload.code !== 'string' || payload.code.trim().length === 0) {
      throw new Error('RoleActivatedEvent requires a valid Role code.');
    }

    if (payload.isActive !== true) {
      throw new Error('RoleActivatedEvent requires isActive to be true.');
    }

    if (
      typeof payload.activatedAt !== 'string' &&
      !(payload.activatedAt instanceof Date)
    ) {
      throw new Error(
        'RoleActivatedEvent requires a valid activation timestamp.',
      );
    }

    // -------------------------------------------------------------------------
    // Value Object Reconstruction
    // -------------------------------------------------------------------------

    const publicId = new PublicEntityId(payload.publicId);

    const code = RoleCode.create(payload.code);

    // -------------------------------------------------------------------------
    // Timestamp Reconstruction
    // -------------------------------------------------------------------------

    const activatedAt = new Date(payload.activatedAt);

    if (Number.isNaN(activatedAt.getTime())) {
      throw new Error(
        'RoleActivatedEvent contains an invalid activation timestamp.',
      );
    }

    // -------------------------------------------------------------------------
    // Event Reconstruction
    // -------------------------------------------------------------------------

    return new RoleActivatedEvent(
      metadata.aggregateId,
      publicId,
      code,
      activatedAt,
      metadata.correlationId ?? metadata.aggregateId,
      metadata.causationId,
      metadata.eventVersion,
      metadata.eventSchemaVersion,
      metadata,
    );
  }

  // ===========================================================================
  // Payload
  // ===========================================================================

  protected override getPayload(): Record<string, unknown> {
    return {
      ...this.getBasePayload(),

      publicId: this.publicId.toString(),

      code: this.code.toString(),

      isActive: true,

      activatedAt: this.activatedAt,
    };
  }
}
