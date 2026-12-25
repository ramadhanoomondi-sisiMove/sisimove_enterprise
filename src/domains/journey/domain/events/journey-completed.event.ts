// -----------------------------------------------------------------------------
// Path: src/domains/journey/domain/events/journey-completed.event.ts
// -----------------------------------------------------------------------------
//
// sisiMove — Journey Completed Event
//
// Raised when a Journey aggregate transitions to COMPLETED.
//
// Responsibilities:
// - Record the Journey completion timestamp.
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
 * Raised when a Journey aggregate is successfully completed.
 *
 * The event records the Journey transition to COMPLETED and its
 * associated completion timestamp.
 *
 * Aggregate identity remains in DomainEvent.metadata.
 */
export class JourneyCompletedEvent extends JourneyDomainEvent {
  // ---------------------------------------------------------------------------
  // Constructor
  // ---------------------------------------------------------------------------

  public constructor(
    journeyId: string,
    public readonly publicId: string,
    public readonly providerPublicId: string,
    completedAt: Date,
    correlationId?: string,
    causationId?: string,
    eventVersion = 1,
    eventSchemaVersion = '1.0.0',
    restoredMetadata?: EventMetadata,
  ) {
    super(
      journeyId,
      'JourneyCompleted',
      correlationId,
      causationId,
      eventVersion,
      eventSchemaVersion,
      restoredMetadata,
    );

    this.completedAt = new Date(completedAt.getTime());

    Object.freeze(this);
  }

  // ---------------------------------------------------------------------------
  // Properties
  // ---------------------------------------------------------------------------

  public readonly completedAt: Date;

  // ---------------------------------------------------------------------------
  // Rehydration
  // ---------------------------------------------------------------------------

  /**
   * Reconstructs a JourneyCompletedEvent from persisted event metadata
   * and payload.
   *
   * The original event metadata is preserved during reconstruction.
   *
   * Rehydration never creates a new event identity.
   */
  public static rehydrate(
    metadata: EventMetadata,
    payload: Record<string, unknown>,
  ): JourneyCompletedEvent {
    // -------------------------------------------------------------------------
    // 1. Validate metadata
    // -------------------------------------------------------------------------

    if (!metadata || typeof metadata !== 'object') {
      throw new Error('JourneyCompletedEvent rehydration requires metadata.');
    }

    if (metadata.aggregateType !== 'Journey') {
      throw new Error('JourneyCompletedEvent requires aggregate type Journey.');
    }

    if (metadata.eventName !== 'JourneyCompleted') {
      throw new Error('JourneyCompletedEvent received an invalid event name.');
    }

    if (
      typeof metadata.aggregateId !== 'string' ||
      metadata.aggregateId.trim().length === 0
    ) {
      throw new Error('JourneyCompletedEvent requires a valid aggregate ID.');
    }

    if (!Number.isInteger(metadata.eventVersion) || metadata.eventVersion < 1) {
      throw new Error('JourneyCompletedEvent requires a valid event version.');
    }

    // -------------------------------------------------------------------------
    // 2. Validate payload
    // -------------------------------------------------------------------------

    if (!payload || typeof payload !== 'object' || Array.isArray(payload)) {
      throw new Error('JourneyCompletedEvent requires a valid payload.');
    }

    const publicId = payload.publicId;
    const providerPublicId = payload.providerPublicId;
    const completedAt = payload.completedAt;

    if (typeof publicId !== 'string' || publicId.trim().length === 0) {
      throw new Error('JourneyCompletedEvent payload requires publicId.');
    }

    if (
      typeof providerPublicId !== 'string' ||
      providerPublicId.trim().length === 0
    ) {
      throw new Error(
        'JourneyCompletedEvent payload requires providerPublicId.',
      );
    }

    // -------------------------------------------------------------------------
    // 3. Restore completion timestamp
    // -------------------------------------------------------------------------

    const restoredCompletedAt =
      completedAt instanceof Date
        ? new Date(completedAt.getTime())
        : typeof completedAt === 'string' || typeof completedAt === 'number'
          ? new Date(completedAt)
          : null;

    if (!restoredCompletedAt || Number.isNaN(restoredCompletedAt.getTime())) {
      throw new Error(
        'JourneyCompletedEvent payload requires a valid completedAt date.',
      );
    }

    // -------------------------------------------------------------------------
    // 4. Restore event
    // -------------------------------------------------------------------------

    return new JourneyCompletedEvent(
      metadata.aggregateId,
      publicId,
      providerPublicId,
      restoredCompletedAt,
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
      completedAt: this.completedAt.toISOString(),
    };
  }
}
