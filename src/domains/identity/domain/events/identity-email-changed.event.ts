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

import { IdentityEmail } from '../value-objects';

// -----------------------------------------------------------------------------
// Event
// -----------------------------------------------------------------------------

/**
 * Emitted when an Identity's email address changes.
 *
 * The aggregate identity is stored in DomainEvent.metadata.aggregateId.
 *
 * The Identity public identity is included in the payload because it is the
 * externally meaningful identifier that may be safely consumed across bounded
 * contexts and application boundaries.
 *
 * The email address is included because downstream consumers may need the new
 * contact address to perform their own bounded-context responsibilities.
 */
export class IdentityEmailChangedEvent extends IdentityDomainEvent {
  // ---------------------------------------------------------------------------
  // Constructor
  // ---------------------------------------------------------------------------

  public constructor(
    aggregateId: string,
    publicId: PublicEntityId,
    email: string,
    changedAt: Date,
    correlationId: string,
    causationId?: string,
    eventVersion = 1,
    eventSchemaVersion = '1.0.0',
    restoredMetadata?: EventMetadata,
  ) {
    super(
      aggregateId,
      'Identity',
      'IdentityEmailChanged',
      correlationId,
      causationId,
      eventVersion,
      eventSchemaVersion,
      restoredMetadata,
    );

    this.publicId = publicId;
    this.email = email;
    this.changedAt = new Date(changedAt);

    Object.freeze(this);
  }

  // ---------------------------------------------------------------------------
  // Properties
  // ---------------------------------------------------------------------------

  /**
   * Public identity of the Identity whose email changed.
   */
  public readonly publicId: PublicEntityId;

  /**
   * New email address assigned to the Identity.
   */
  public readonly email: string;

  /**
   * Timestamp at which the email address was changed.
   */
  public readonly changedAt: Date;

  // ---------------------------------------------------------------------------
  // Rehydrate
  // ---------------------------------------------------------------------------

  /**
   * Reconstructs a persisted IdentityEmailChangedEvent.
   *
   * Validates the persisted payload and restores the original event metadata.
   */
  public static rehydrate(
    metadata: EventMetadata,
    payload: Record<string, unknown>,
  ): IdentityEmailChangedEvent {
    // -------------------------------------------------------------------------
    // Metadata Validation
    // -------------------------------------------------------------------------

    if (!metadata || typeof metadata !== 'object') {
      throw new Error(
        'IdentityEmailChangedEvent rehydration requires metadata.',
      );
    }

    if (
      metadata.eventName !== 'IdentityEmailChanged' ||
      metadata.aggregateType !== 'Identity'
    ) {
      throw new Error(
        'Invalid metadata for IdentityEmailChangedEvent rehydration.',
      );
    }

    if (!Number.isInteger(metadata.eventVersion) || metadata.eventVersion < 1) {
      throw new Error(
        'IdentityEmailChangedEvent requires a valid event version.',
      );
    }

    if (
      typeof metadata.aggregateId !== 'string' ||
      metadata.aggregateId.trim().length === 0
    ) {
      throw new Error(
        'IdentityEmailChangedEvent requires a valid aggregate ID.',
      );
    }

    // -------------------------------------------------------------------------
    // Payload Validation
    // -------------------------------------------------------------------------

    if (!payload || typeof payload !== 'object' || Array.isArray(payload)) {
      throw new Error(
        'IdentityEmailChangedEvent requires a valid object payload.',
      );
    }

    if (
      typeof payload.publicId !== 'string' ||
      payload.publicId.trim().length === 0
    ) {
      throw new Error(
        'IdentityEmailChangedEvent requires a valid public identity.',
      );
    }

    if (
      typeof payload.email !== 'string' ||
      payload.email.trim().length === 0
    ) {
      throw new Error(
        'IdentityEmailChangedEvent requires a valid email address.',
      );
    }

    if (
      typeof payload.changedAt !== 'string' ||
      payload.changedAt.trim().length === 0
    ) {
      throw new Error(
        'IdentityEmailChangedEvent requires a valid change timestamp.',
      );
    }

    // -------------------------------------------------------------------------
    // Value Object Validation
    // -------------------------------------------------------------------------

    const email = IdentityEmail.create(payload.email).toString();

    const publicId = new PublicEntityId(payload.publicId);

    // -------------------------------------------------------------------------
    // Timestamp Reconstruction
    // -------------------------------------------------------------------------

    const changedAt = new Date(payload.changedAt);

    if (Number.isNaN(changedAt.getTime())) {
      throw new Error(
        'IdentityEmailChangedEvent contains an invalid change timestamp.',
      );
    }

    // -------------------------------------------------------------------------
    // Event Reconstruction
    // -------------------------------------------------------------------------

    return new IdentityEmailChangedEvent(
      metadata.aggregateId,
      publicId,
      email,
      changedAt,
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

      email: this.email,

      changedAt: this.changedAt.toISOString(),
    };
  }
}
