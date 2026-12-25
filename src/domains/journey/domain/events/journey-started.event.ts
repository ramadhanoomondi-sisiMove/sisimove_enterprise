// -----------------------------------------------------------------------------
// Path: src/domains/journey/domain/events/journey-started.event.ts
// -----------------------------------------------------------------------------
//
// sisiMove — Journey Started Event
//
// Raised when a Journey aggregate transitions to IN_PROGRESS.
//
// Responsibilities:
// - Record the Journey start timestamp.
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
 * Raised when a Journey aggregate successfully starts.
 *
 * The event records the Journey transition to IN_PROGRESS and its
 * associated start timestamp.
 *
 * Aggregate identity remains in DomainEvent.metadata.
 */
export class JourneyStartedEvent extends JourneyDomainEvent {
  // ---------------------------------------------------------------------------
  // Constructor
  // ---------------------------------------------------------------------------

  public constructor(
    journeyId: string,
    public readonly publicId: string,
    public readonly providerPublicId: string,
    startedAt: Date,
    correlationId?: string,
    causationId?: string,
    eventVersion = 1,
    eventSchemaVersion = '1.0.0',
    restoredMetadata?: EventMetadata,
  ) {
    super(
      journeyId,
      'JourneyStarted',
      correlationId,
      causationId,
      eventVersion,
      eventSchemaVersion,
      restoredMetadata,
    );

    this.startedAt = new Date(startedAt.getTime());

    Object.freeze(this);
  }

  // ---------------------------------------------------------------------------
  // Properties
  // ---------------------------------------------------------------------------

  public readonly startedAt: Date;

  // ---------------------------------------------------------------------------
  // Rehydration
  // ---------------------------------------------------------------------------

  /**
   * Reconstructs a JourneyStartedEvent from persisted event metadata
   * and payload.
   *
   * The original event metadata is preserved during reconstruction.
   *
   * Rehydration never creates a new event identity.
   */
  public static rehydrate(
    metadata: EventMetadata,
    payload: Record<string, unknown>,
  ): JourneyStartedEvent {
    // -------------------------------------------------------------------------
    // 1. Validate metadata
    // -------------------------------------------------------------------------

    if (!metadata || typeof metadata !== 'object') {
      throw new Error('JourneyStartedEvent rehydration requires metadata.');
    }

    if (metadata.aggregateType !== 'Journey') {
      throw new Error('JourneyStartedEvent requires aggregate type Journey.');
    }

    if (metadata.eventName !== 'JourneyStarted') {
      throw new Error('JourneyStartedEvent received an invalid event name.');
    }

    if (
      typeof metadata.aggregateId !== 'string' ||
      metadata.aggregateId.trim().length === 0
    ) {
      throw new Error('JourneyStartedEvent requires a valid aggregate ID.');
    }

    if (!Number.isInteger(metadata.eventVersion) || metadata.eventVersion < 1) {
      throw new Error('JourneyStartedEvent requires a valid event version.');
    }

    // -------------------------------------------------------------------------
    // 2. Validate payload
    // -------------------------------------------------------------------------

    if (!payload || typeof payload !== 'object' || Array.isArray(payload)) {
      throw new Error('JourneyStartedEvent requires a valid payload.');
    }

    const publicId = payload.publicId;
    const providerPublicId = payload.providerPublicId;
    const startedAt = payload.startedAt;

    if (typeof publicId !== 'string' || publicId.trim().length === 0) {
      throw new Error('JourneyStartedEvent payload requires publicId.');
    }

    if (
      typeof providerPublicId !== 'string' ||
      providerPublicId.trim().length === 0
    ) {
      throw new Error('JourneyStartedEvent payload requires providerPublicId.');
    }

    // -------------------------------------------------------------------------
    // 3. Restore start timestamp
    // -------------------------------------------------------------------------

    const restoredStartedAt =
      startedAt instanceof Date
        ? new Date(startedAt.getTime())
        : typeof startedAt === 'string' || typeof startedAt === 'number'
          ? new Date(startedAt)
          : null;

    if (!restoredStartedAt || Number.isNaN(restoredStartedAt.getTime())) {
      throw new Error(
        'JourneyStartedEvent payload requires a valid startedAt date.',
      );
    }

    // -------------------------------------------------------------------------
    // 4. Restore event
    // -------------------------------------------------------------------------

    return new JourneyStartedEvent(
      metadata.aggregateId,
      publicId,
      providerPublicId,
      restoredStartedAt,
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
      startedAt: this.startedAt.toISOString(),
    };
  }
}
