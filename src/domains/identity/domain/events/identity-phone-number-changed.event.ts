import type { EventMetadata } from '../../../../foundation/kernel/domain/domain-event';

// -----------------------------------------------------------------------------
// Foundation
// -----------------------------------------------------------------------------

import { PublicEntityId } from '../../../../foundation/kernel/domain/public-entity-id';

// -----------------------------------------------------------------------------
// Identity
// -----------------------------------------------------------------------------

import { IdentityPhoneNumber } from '../value-objects';
import { IdentityDomainEvent } from './identity-domain.event';

// -----------------------------------------------------------------------------
// Event
// -----------------------------------------------------------------------------

/**
 * Emitted when an Identity's phone number changes.
 *
 * The aggregate identity is stored in DomainEvent.metadata.aggregateId.
 *
 * The Identity public identity is included in the payload because it is the
 * externally meaningful identifier that may be safely consumed across bounded
 * contexts and application boundaries.
 *
 * The new phone number is included because downstream consumers may require
 * the updated contact destination for their own bounded-context responsibilities.
 */
export class IdentityPhoneNumberChangedEvent extends IdentityDomainEvent {
  // ---------------------------------------------------------------------------
  // Constructor
  // ---------------------------------------------------------------------------

  public constructor(
    aggregateId: string,
    publicId: PublicEntityId,
    phoneNumber: string,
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
      'IdentityPhoneNumberChanged',
      correlationId,
      causationId,
      eventVersion,
      eventSchemaVersion,
      restoredMetadata,
    );

    this.publicId = publicId;
    this.phoneNumber = phoneNumber;
    this.changedAt = new Date(changedAt);

    Object.freeze(this);
  }

  // ---------------------------------------------------------------------------
  // Properties
  // ---------------------------------------------------------------------------

  /**
   * Public identity of the Identity whose phone number changed.
   */
  public readonly publicId: PublicEntityId;

  /**
   * New phone number assigned to the Identity.
   */
  public readonly phoneNumber: string;

  /**
   * Timestamp at which the phone number was changed.
   */
  public readonly changedAt: Date;

  // ---------------------------------------------------------------------------
  // Rehydrate
  // ---------------------------------------------------------------------------

  /**
   * Reconstructs a persisted IdentityPhoneNumberChangedEvent.
   *
   * Validates the persisted payload and restores the original event metadata.
   */
  public static rehydrate(
    metadata: EventMetadata,
    payload: Record<string, unknown>,
  ): IdentityPhoneNumberChangedEvent {
    // -------------------------------------------------------------------------
    // Metadata Validation
    // -------------------------------------------------------------------------

    if (!metadata || typeof metadata !== 'object') {
      throw new Error(
        'IdentityPhoneNumberChangedEvent rehydration requires metadata.',
      );
    }

    if (
      metadata.eventName !== 'IdentityPhoneNumberChanged' ||
      metadata.aggregateType !== 'Identity'
    ) {
      throw new Error(
        'Invalid metadata for IdentityPhoneNumberChangedEvent rehydration.',
      );
    }

    if (!Number.isInteger(metadata.eventVersion) || metadata.eventVersion < 1) {
      throw new Error(
        'IdentityPhoneNumberChangedEvent requires a valid event version.',
      );
    }

    if (
      typeof metadata.aggregateId !== 'string' ||
      metadata.aggregateId.trim().length === 0
    ) {
      throw new Error(
        'IdentityPhoneNumberChangedEvent requires a valid aggregate ID.',
      );
    }

    // -------------------------------------------------------------------------
    // Payload Validation
    // -------------------------------------------------------------------------

    if (!payload || typeof payload !== 'object' || Array.isArray(payload)) {
      throw new Error(
        'IdentityPhoneNumberChangedEvent requires a valid object payload.',
      );
    }

    if (
      typeof payload.publicId !== 'string' ||
      payload.publicId.trim().length === 0
    ) {
      throw new Error(
        'IdentityPhoneNumberChangedEvent requires a valid public identity.',
      );
    }

    if (
      typeof payload.phoneNumber !== 'string' ||
      payload.phoneNumber.trim().length === 0
    ) {
      throw new Error(
        'IdentityPhoneNumberChangedEvent requires a valid phone number.',
      );
    }

    if (
      typeof payload.changedAt !== 'string' ||
      payload.changedAt.trim().length === 0
    ) {
      throw new Error(
        'IdentityPhoneNumberChangedEvent requires a valid change timestamp.',
      );
    }

    // -------------------------------------------------------------------------
    // Value Object Reconstruction
    // -------------------------------------------------------------------------

    const publicId = new PublicEntityId(payload.publicId);

    const phoneNumber = IdentityPhoneNumber.create(
      payload.phoneNumber,
    ).toString();

    // -------------------------------------------------------------------------
    // Timestamp Reconstruction
    // -------------------------------------------------------------------------

    const changedAt = new Date(payload.changedAt);

    if (Number.isNaN(changedAt.getTime())) {
      throw new Error(
        'IdentityPhoneNumberChangedEvent contains an invalid change timestamp.',
      );
    }

    // -------------------------------------------------------------------------
    // Event Reconstruction
    // -------------------------------------------------------------------------

    return new IdentityPhoneNumberChangedEvent(
      metadata.aggregateId,
      publicId,
      phoneNumber,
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

      phoneNumber: this.phoneNumber,

      changedAt: this.changedAt.toISOString(),
    };
  }
}
