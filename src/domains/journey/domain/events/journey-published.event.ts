// -----------------------------------------------------------------------------
// Path: src/domains/journey/domain/events/journey-published.event.ts
// -----------------------------------------------------------------------------
//
// sisiMove — Journey Published Event
//
// Raised when a Journey aggregate transitions to PUBLISHED.
//
// Responsibilities:
// - Record the Journey publication timestamp.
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
 * Raised when a Journey aggregate is successfully published.
 *
 * The event records the Journey transition to PUBLISHED and its
 * associated publication timestamp.
 *
 * Aggregate identity remains in DomainEvent.metadata.
 */
export class JourneyPublishedEvent extends JourneyDomainEvent {
  // ---------------------------------------------------------------------------
  // Constructor
  // ---------------------------------------------------------------------------

  public constructor(
    journeyId: string,
    public readonly publicId: string,
    public readonly providerPublicId: string,
    publishedAt: Date,
    correlationId?: string,
    causationId?: string,
    eventVersion = 1,
    eventSchemaVersion = '1.0.0',
    restoredMetadata?: EventMetadata,
  ) {
    super(
      journeyId,
      'JourneyPublished',
      correlationId,
      causationId,
      eventVersion,
      eventSchemaVersion,
      restoredMetadata,
    );

    this.publishedAt = new Date(publishedAt.getTime());

    Object.freeze(this);
  }

  // ---------------------------------------------------------------------------
  // Properties
  // ---------------------------------------------------------------------------

  public readonly publishedAt: Date;

  // ---------------------------------------------------------------------------
  // Rehydration
  // ---------------------------------------------------------------------------

  /**
   * Reconstructs a JourneyPublishedEvent from persisted event metadata
   * and payload.
   *
   * The original event metadata is preserved during reconstruction.
   *
   * Rehydration never creates a new event identity.
   */
  public static rehydrate(
    metadata: EventMetadata,
    payload: Record<string, unknown>,
  ): JourneyPublishedEvent {
    // -------------------------------------------------------------------------
    // 1. Validate metadata
    // -------------------------------------------------------------------------

    if (!metadata || typeof metadata !== 'object') {
      throw new Error('JourneyPublishedEvent rehydration requires metadata.');
    }

    if (metadata.aggregateType !== 'Journey') {
      throw new Error('JourneyPublishedEvent requires aggregate type Journey.');
    }

    if (metadata.eventName !== 'JourneyPublished') {
      throw new Error('JourneyPublishedEvent received an invalid event name.');
    }

    if (
      typeof metadata.aggregateId !== 'string' ||
      metadata.aggregateId.trim().length === 0
    ) {
      throw new Error('JourneyPublishedEvent requires a valid aggregate ID.');
    }

    if (!Number.isInteger(metadata.eventVersion) || metadata.eventVersion < 1) {
      throw new Error('JourneyPublishedEvent requires a valid event version.');
    }

    // -------------------------------------------------------------------------
    // 2. Validate payload
    // -------------------------------------------------------------------------

    if (!payload || typeof payload !== 'object' || Array.isArray(payload)) {
      throw new Error('JourneyPublishedEvent requires a valid payload.');
    }

    const publicId = payload.publicId;
    const providerPublicId = payload.providerPublicId;
    const publishedAt = payload.publishedAt;

    if (typeof publicId !== 'string' || publicId.trim().length === 0) {
      throw new Error('JourneyPublishedEvent payload requires publicId.');
    }

    if (
      typeof providerPublicId !== 'string' ||
      providerPublicId.trim().length === 0
    ) {
      throw new Error(
        'JourneyPublishedEvent payload requires providerPublicId.',
      );
    }

    // -------------------------------------------------------------------------
    // 3. Restore publication timestamp
    // -------------------------------------------------------------------------

    const restoredPublishedAt =
      publishedAt instanceof Date
        ? new Date(publishedAt.getTime())
        : typeof publishedAt === 'string' || typeof publishedAt === 'number'
          ? new Date(publishedAt)
          : null;

    if (!restoredPublishedAt || Number.isNaN(restoredPublishedAt.getTime())) {
      throw new Error(
        'JourneyPublishedEvent payload requires a valid publishedAt date.',
      );
    }

    // -------------------------------------------------------------------------
    // 4. Restore event
    // -------------------------------------------------------------------------

    return new JourneyPublishedEvent(
      metadata.aggregateId,
      publicId,
      providerPublicId,
      restoredPublishedAt,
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
      publishedAt: this.publishedAt.toISOString(),
    };
  }
}
