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
 * Emitted when an Identity transitions into the CLOSED lifecycle state.
 *
 * Closing an Identity represents a terminal lifecycle transition. The Identity
 * aggregate remains identifiable for historical, audit, and domain integrity
 * purposes unless an explicit data-retention policy defines otherwise.
 *
 * The aggregate identity is stored in DomainEvent.metadata.aggregateId.
 *
 * The Identity public identity is included in the payload because it is the
 * externally meaningful identifier that may be safely consumed across bounded
 * contexts and application boundaries.
 */
export class IdentityClosedEvent extends IdentityDomainEvent {
  // ---------------------------------------------------------------------------
  // Constructor
  // ---------------------------------------------------------------------------

  public constructor(
    aggregateId: string,
    publicId: PublicEntityId,
    closedAt: Date,
    correlationId: string,
    causationId?: string,
    eventVersion = 1,
    eventSchemaVersion = '1.0.0',
    restoredMetadata?: EventMetadata,
  ) {
    super(
      aggregateId,
      'Identity',
      'IdentityClosed',
      correlationId,
      causationId,
      eventVersion,
      eventSchemaVersion,
      restoredMetadata,
    );

    this.publicId = publicId;
    this.closedAt = new Date(closedAt);

    Object.freeze(this);
  }

  // ---------------------------------------------------------------------------
  // Properties
  // ---------------------------------------------------------------------------

  /**
   * Public identity of the closed Identity.
   *
   * This is the externally meaningful identifier and is safe to expose across
   * bounded contexts and application boundaries.
   */
  public readonly publicId: PublicEntityId;

  /**
   * Timestamp at which the Identity entered the CLOSED lifecycle state.
   */
  public readonly closedAt: Date;

  // ---------------------------------------------------------------------------
  // Rehydrate
  // ---------------------------------------------------------------------------

  /**
   * Reconstructs a persisted IdentityClosedEvent.
   *
   * Validates the event payload and restores the original event metadata.
   */
  public static rehydrate(
    metadata: EventMetadata,
    payload: Record<string, unknown>,
  ): IdentityClosedEvent {
    // -------------------------------------------------------------------------
    // Metadata validation
    // -------------------------------------------------------------------------

    if (!metadata || typeof metadata !== 'object') {
      throw new Error('IdentityClosedEvent rehydration requires metadata.');
    }

    if (
      metadata.eventName !== 'IdentityClosed' ||
      metadata.aggregateType !== 'Identity'
    ) {
      throw new Error('Invalid metadata for IdentityClosedEvent rehydration.');
    }

    if (!Number.isInteger(metadata.eventVersion) || metadata.eventVersion < 1) {
      throw new Error('IdentityClosedEvent requires a valid event version.');
    }

    if (
      typeof metadata.aggregateId !== 'string' ||
      metadata.aggregateId.trim().length === 0
    ) {
      throw new Error('IdentityClosedEvent requires a valid aggregate ID.');
    }

    // -------------------------------------------------------------------------
    // Payload validation
    // -------------------------------------------------------------------------

    if (!payload || typeof payload !== 'object' || Array.isArray(payload)) {
      throw new Error('IdentityClosedEvent requires a valid object payload.');
    }

    if (
      typeof payload.publicId !== 'string' ||
      payload.publicId.trim().length === 0
    ) {
      throw new Error('IdentityClosedEvent requires a valid public identity.');
    }

    if (
      typeof payload.closedAt !== 'string' ||
      payload.closedAt.trim().length === 0
    ) {
      throw new Error(
        'IdentityClosedEvent requires a valid closure timestamp.',
      );
    }

    const closedAt = new Date(payload.closedAt);

    if (Number.isNaN(closedAt.getTime())) {
      throw new Error(
        'IdentityClosedEvent contains an invalid closure timestamp.',
      );
    }

    // -------------------------------------------------------------------------
    // Event reconstruction
    // -------------------------------------------------------------------------

    return new IdentityClosedEvent(
      metadata.aggregateId,
      new PublicEntityId(payload.publicId),
      closedAt,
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

      closedAt: this.closedAt.toISOString(),
    };
  }
}
