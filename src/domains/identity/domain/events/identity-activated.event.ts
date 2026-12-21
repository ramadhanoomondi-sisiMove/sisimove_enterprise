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
// Event
// -----------------------------------------------------------------------------

/**
 * Emitted when an Identity transitions into the ACTIVE lifecycle state.
 *
 * The aggregate identity is stored in DomainEvent.metadata.aggregateId.
 *
 * The Identity public identity is included in the payload because it is the
 * externally meaningful identifier that may be safely consumed across bounded
 * contexts and application boundaries.
 *
 * Activation itself does not require correlation or causation identifiers.
 */
export class IdentityActivatedEvent extends IdentityDomainEvent {
  // ---------------------------------------------------------------------------
  // Constructor
  // ---------------------------------------------------------------------------

  public constructor(
    aggregateId: string,
    publicId: PublicEntityId,
    activatedAt: Date,
    eventVersion = 1,
    eventSchemaVersion = '1.0.0',
    restoredMetadata?: EventMetadata,
  ) {
    super(
      aggregateId,
      'Identity',
      'IdentityActivated',
      undefined,
      undefined,
      eventVersion,
      eventSchemaVersion,
      restoredMetadata,
    );

    this.publicId = publicId;
    this.activatedAt = new Date(activatedAt);

    Object.freeze(this);
  }

  // ---------------------------------------------------------------------------
  // Properties
  // ---------------------------------------------------------------------------

  /**
   * Public identity of the activated Identity.
   *
   * This is the externally meaningful identifier and is safe to expose across
   * bounded contexts and application boundaries.
   */
  public readonly publicId: PublicEntityId;

  /**
   * Timestamp at which the Identity entered the ACTIVE lifecycle state.
   */
  public readonly activatedAt: Date;

  // ---------------------------------------------------------------------------
  // Rehydrate
  // ---------------------------------------------------------------------------

  /**
   * Reconstructs a persisted IdentityActivatedEvent.
   *
   * Validates the event payload and restores the original event metadata.
   */
  public static rehydrate(
    metadata: EventMetadata,
    payload: Record<string, unknown>,
  ): IdentityActivatedEvent {
    // -------------------------------------------------------------------------
    // Metadata validation
    // -------------------------------------------------------------------------

    if (!metadata || typeof metadata !== 'object') {
      throw new Error('IdentityActivatedEvent rehydration requires metadata.');
    }

    if (
      metadata.eventName !== 'IdentityActivated' ||
      metadata.aggregateType !== 'Identity'
    ) {
      throw new Error(
        'Invalid metadata for IdentityActivatedEvent rehydration.',
      );
    }

    if (!Number.isInteger(metadata.eventVersion) || metadata.eventVersion < 1) {
      throw new Error('IdentityActivatedEvent requires a valid event version.');
    }

    if (
      typeof metadata.aggregateId !== 'string' ||
      metadata.aggregateId.trim().length === 0
    ) {
      throw new Error('IdentityActivatedEvent requires a valid aggregate ID.');
    }

    // -------------------------------------------------------------------------
    // Payload validation
    // -------------------------------------------------------------------------

    if (!payload || typeof payload !== 'object' || Array.isArray(payload)) {
      throw new Error(
        'IdentityActivatedEvent requires a valid object payload.',
      );
    }

    if (
      typeof payload.publicId !== 'string' ||
      payload.publicId.trim().length === 0
    ) {
      throw new Error(
        'IdentityActivatedEvent requires a valid public identity.',
      );
    }

    if (
      typeof payload.activatedAt !== 'string' ||
      payload.activatedAt.trim().length === 0
    ) {
      throw new Error(
        'IdentityActivatedEvent requires a valid activation timestamp.',
      );
    }

    const activatedAt = new Date(payload.activatedAt);

    if (Number.isNaN(activatedAt.getTime())) {
      throw new Error(
        'IdentityActivatedEvent contains an invalid activation timestamp.',
      );
    }

    // -------------------------------------------------------------------------
    // Event reconstruction
    // -------------------------------------------------------------------------

    return new IdentityActivatedEvent(
      metadata.aggregateId,
      new PublicEntityId(payload.publicId),
      activatedAt,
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

      activatedAt: this.activatedAt.toISOString(),
    };
  }
}
