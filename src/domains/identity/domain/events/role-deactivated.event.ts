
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

// -----------------------------------------------------------------------------
// Event
// -----------------------------------------------------------------------------

/**
 * Emitted when a Role becomes inactive.
 *
 * The Role aggregate identity is stored in DomainEvent.metadata.
 *
 * The Role public identity is included in the payload because it is the
 * externally meaningful identity of the deactivated Role.
 */
export class RoleDeactivatedEvent extends IdentityDomainEvent {
  // ---------------------------------------------------------------------------
  // Constructor
  // ---------------------------------------------------------------------------

  public constructor(
    aggregateId: string,
    publicId: PublicEntityId,
    code: string,
    deactivatedAt: Date,
    correlationId: string,
    causationId?: string,
    eventVersion = 1,
    eventSchemaVersion = '1.0.0',
    restoredMetadata?: EventMetadata,
  ) {
    super(
      aggregateId,
      'Role',
      'RoleDeactivated',
      correlationId,
      causationId,
      eventVersion,
      eventSchemaVersion,
      restoredMetadata,
    );

    this.publicId = publicId;
    this.code = code;
    this.deactivatedAt = new Date(deactivatedAt);

    Object.freeze(this);
  }

  // ---------------------------------------------------------------------------
  // Properties
  // ---------------------------------------------------------------------------

  /**
   * Public identity of the Role.
   */
  public readonly publicId: PublicEntityId;

  /**
   * Stable machine-readable Role code.
   */
  public readonly code: string;

  /**
   * Timestamp at which the Role was deactivated.
   */
  public readonly deactivatedAt: Date;

  // ---------------------------------------------------------------------------
  // Rehydrate
  // ---------------------------------------------------------------------------

  /**
   * Reconstructs a persisted RoleDeactivatedEvent.
   *
   * Validates the persisted payload and restores the original event metadata.
   */
  public static rehydrate(
    metadata: EventMetadata,
    payload: Record<string, unknown>,
  ): RoleDeactivatedEvent {
    // -------------------------------------------------------------------------
    // Metadata Validation
    // -------------------------------------------------------------------------

    if (!metadata || typeof metadata !== 'object') {
      throw new Error(
        'RoleDeactivatedEvent rehydration requires metadata.',
      );
    }

    if (
      metadata.eventName !== 'RoleDeactivated' ||
      metadata.aggregateType !== 'Role'
    ) {
      throw new Error(
        'Invalid metadata for RoleDeactivatedEvent rehydration.',
      );
    }

    if (
      !Number.isInteger(metadata.eventVersion) ||
      metadata.eventVersion < 1
    ) {
      throw new Error(
        'RoleDeactivatedEvent requires a valid event version.',
      );
    }

    if (
      typeof metadata.aggregateId !== 'string' ||
      metadata.aggregateId.trim().length === 0
    ) {
      throw new Error(
        'RoleDeactivatedEvent requires a valid aggregate ID.',
      );
    }

    // -------------------------------------------------------------------------
    // Payload Validation
    // -------------------------------------------------------------------------

    if (!payload || typeof payload !== 'object' || Array.isArray(payload)) {
      throw new Error(
        'RoleDeactivatedEvent requires a valid object payload.',
      );
    }

    if (
      typeof payload.publicId !== 'string' ||
      payload.publicId.trim().length === 0
    ) {
      throw new Error(
        'RoleDeactivatedEvent requires a valid Role public ID.',
      );
    }

    if (
      typeof payload.code !== 'string' ||
      payload.code.trim().length === 0
    ) {
      throw new Error(
        'RoleDeactivatedEvent requires a valid Role code.',
      );
    }

    if (payload.isActive !== false) {
      throw new Error(
        'RoleDeactivatedEvent requires isActive to be false.',
      );
    }

    if (
      typeof payload.deactivatedAt !== 'string' &&
      !(payload.deactivatedAt instanceof Date)
    ) {
      throw new Error(
        'RoleDeactivatedEvent requires a valid deactivation timestamp.',
      );
    }

    // -------------------------------------------------------------------------
    // Value Object Reconstruction
    // -------------------------------------------------------------------------

    const publicId = new PublicEntityId(payload.publicId);

    const code = RoleCode.create(payload.code).toString();

    // -------------------------------------------------------------------------
    // Timestamp Reconstruction
    // -------------------------------------------------------------------------

    const deactivatedAt = new Date(payload.deactivatedAt);

    if (Number.isNaN(deactivatedAt.getTime())) {
      throw new Error(
        'RoleDeactivatedEvent contains an invalid deactivation timestamp.',
      );
    }

    // -------------------------------------------------------------------------
    // Event Reconstruction
    // -------------------------------------------------------------------------

    return new RoleDeactivatedEvent(
      metadata.aggregateId,
      publicId,
      code,
      deactivatedAt,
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

      code: this.code,

      isActive: false,

      deactivatedAt: this.deactivatedAt,
    };
  }
}
