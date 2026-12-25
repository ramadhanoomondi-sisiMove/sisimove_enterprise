// -----------------------------------------------------------------------------
// Path: src/domains/journey/domain/events/journey-expired.event.ts
// -----------------------------------------------------------------------------
//
// sisiMove — Journey Expired Event
//
// Raised when a Journey aggregate transitions to EXPIRED.
//
// Responsibilities:
// - Record the Journey expiration timestamp.
// - Preserve Journey public identity in the event payload.
// - Support persisted event rehydration.
// - Preserve original event metadata during rehydration.
// - Exclude aggregate identity from the event payload.
// - Maintain event immutability.
//
// -----------------------------------------------------------------------------

// -----------------------------------------------------------------------------
// Foundation
// -----------------------------------------------------------------------------

import type { EventMetadata } from '../../../../foundation/kernel/domain/domain-event';

// -----------------------------------------------------------------------------
// Journey
// -----------------------------------------------------------------------------

import { JourneyDomainEvent } from './journey-domain.event';

// -----------------------------------------------------------------------------
// Event
// -----------------------------------------------------------------------------

/**
 * Raised when a Journey aggregate expires.
 *
 * The event records the Journey transition to EXPIRED and its
 * associated expiration timestamp.
 *
 * Aggregate identity remains in DomainEvent.metadata.
 */
export class JourneyExpiredEvent extends JourneyDomainEvent {
  // ---------------------------------------------------------------------------
  // Constructor
  // ---------------------------------------------------------------------------

  public constructor(
    journeyId: string,
    public readonly publicId: string,
    public readonly providerPublicId: string,
    expiredAt: Date,
    correlationId?: string,
    causationId?: string,
    eventVersion = 1,
    eventSchemaVersion = '1.0.0',
    restoredMetadata?: EventMetadata,
  ) {
    super(
      journeyId,
      'JourneyExpired',
      correlationId,
      causationId,
      eventVersion,
      eventSchemaVersion,
      restoredMetadata,
    );

    this.expiredAt = new Date(expiredAt.getTime());

    Object.freeze(this);
  }

  // ---------------------------------------------------------------------------
  // Properties
  // ---------------------------------------------------------------------------

  public readonly expiredAt: Date;

  // ---------------------------------------------------------------------------
  // Rehydration
  // ---------------------------------------------------------------------------

  /**
   * Reconstructs a JourneyExpiredEvent from persisted event metadata
   * and payload.
   *
   * The original event metadata is preserved during reconstruction.
   *
   * Rehydration never creates a new event identity.
   */
  public static rehydrate(
    metadata: EventMetadata,
    payload: Record<string, unknown>,
  ): JourneyExpiredEvent {
    // -------------------------------------------------------------------------
    // 1. Validate metadata
    // -------------------------------------------------------------------------

    if (!metadata || typeof metadata !== 'object') {
      throw new Error('JourneyExpiredEvent rehydration requires metadata.');
    }

    if (metadata.aggregateType !== 'Journey') {
      throw new Error('JourneyExpiredEvent requires aggregate type Journey.');
    }

    if (metadata.eventName !== 'JourneyExpired') {
      throw new Error('JourneyExpiredEvent received an invalid event name.');
    }

    if (
      typeof metadata.aggregateId !== 'string' ||
      metadata.aggregateId.trim().length === 0
    ) {
      throw new Error('JourneyExpiredEvent requires a valid aggregate ID.');
    }

    if (!Number.isInteger(metadata.eventVersion) || metadata.eventVersion < 1) {
      throw new Error('JourneyExpiredEvent requires a valid event version.');
    }

    // -------------------------------------------------------------------------
    // 2. Validate payload
    // -------------------------------------------------------------------------

    if (!payload || typeof payload !== 'object' || Array.isArray(payload)) {
      throw new Error('JourneyExpiredEvent requires a valid payload.');
    }

    const publicId = payload.publicId;
    const providerPublicId = payload.providerPublicId;
    const expiredAt = payload.expiredAt;

    if (typeof publicId !== 'string' || publicId.trim().length === 0) {
      throw new Error('JourneyExpiredEvent payload requires publicId.');
    }

    if (
      typeof providerPublicId !== 'string' ||
      providerPublicId.trim().length === 0
    ) {
      throw new Error('JourneyExpiredEvent payload requires providerPublicId.');
    }

    // -------------------------------------------------------------------------
    // 3. Restore expiration timestamp
    // -------------------------------------------------------------------------

    const restoredExpiredAt =
      expiredAt instanceof Date
        ? new Date(expiredAt.getTime())
        : typeof expiredAt === 'string' || typeof expiredAt === 'number'
          ? new Date(expiredAt)
          : null;

    if (!restoredExpiredAt || Number.isNaN(restoredExpiredAt.getTime())) {
      throw new Error(
        'JourneyExpiredEvent payload requires a valid expiredAt date.',
      );
    }

    // -------------------------------------------------------------------------
    // 4. Restore event
    // -------------------------------------------------------------------------

    return new JourneyExpiredEvent(
      metadata.aggregateId,
      publicId,
      providerPublicId,
      restoredExpiredAt,
      metadata.correlationId,
      metadata.causationId,
      metadata.eventVersion,
      metadata.eventSchemaVersion,
      metadata,
    );
  }

  // ---------------------------------------------------------------------------
  // Payload
  // ---------------------------------------------------------------------------

  /**
   * Returns the event-specific payload.
   *
   * Aggregate identity remains in DomainEvent.metadata and is therefore
   * not duplicated in the event payload.
   *
   * Date values are serialized using ISO 8601.
   */
  protected getPayload(): Record<string, unknown> {
    return {
      ...this.getBasePayload(),
      publicId: this.publicId,
      providerPublicId: this.providerPublicId,
      expiredAt: this.expiredAt.toISOString(),
    };
  }
}
