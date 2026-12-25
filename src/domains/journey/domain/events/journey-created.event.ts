// -----------------------------------------------------------------------------
// Path: src/domains/journey/domain/events/journey-created.event.ts
// -----------------------------------------------------------------------------
//
// sisiMove — Journey Created Event
//
// Raised when a Journey aggregate is created.
//
// Responsibilities:
// - Record the creation of a Journey aggregate.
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
 * Raised when a Journey aggregate is successfully created.
 *
 * The event records the creation of a Journey aggregate and its
 * associated public identifiers.
 *
 * Aggregate identity remains in DomainEvent.metadata.
 */
export class JourneyCreatedEvent extends JourneyDomainEvent {
  // ---------------------------------------------------------------------------
  // Constructor
  // ---------------------------------------------------------------------------

  public constructor(
    journeyId: string,
    public readonly publicId: string,
    public readonly providerPublicId: string,
    correlationId?: string,
    causationId?: string,
    eventVersion = 1,
    eventSchemaVersion = '1.0.0',
    restoredMetadata?: EventMetadata,
  ) {
    super(
      journeyId,
      'JourneyCreated',
      correlationId,
      causationId,
      eventVersion,
      eventSchemaVersion,
      restoredMetadata,
    );

    Object.freeze(this);
  }

  // ---------------------------------------------------------------------------
  // Rehydration
  // ---------------------------------------------------------------------------

  /**
   * Reconstructs a JourneyCreatedEvent from persisted event metadata
   * and payload.
   *
   * The original event metadata is preserved during reconstruction.
   *
   * Rehydration never creates a new event identity.
   */
  public static rehydrate(
    metadata: EventMetadata,
    payload: Record<string, unknown>,
  ): JourneyCreatedEvent {
    // -------------------------------------------------------------------------
    // 1. Validate metadata
    // -------------------------------------------------------------------------

    if (!metadata || typeof metadata !== 'object') {
      throw new Error('JourneyCreatedEvent rehydration requires metadata.');
    }

    if (metadata.aggregateType !== 'Journey') {
      throw new Error('JourneyCreatedEvent requires aggregate type Journey.');
    }

    if (metadata.eventName !== 'JourneyCreated') {
      throw new Error('JourneyCreatedEvent received an invalid event name.');
    }

    if (
      typeof metadata.aggregateId !== 'string' ||
      metadata.aggregateId.trim().length === 0
    ) {
      throw new Error('JourneyCreatedEvent requires a valid aggregate ID.');
    }

    if (!Number.isInteger(metadata.eventVersion) || metadata.eventVersion < 1) {
      throw new Error('JourneyCreatedEvent requires a valid event version.');
    }

    // -------------------------------------------------------------------------
    // 2. Validate payload
    // -------------------------------------------------------------------------

    if (!payload || typeof payload !== 'object' || Array.isArray(payload)) {
      throw new Error('JourneyCreatedEvent requires a valid payload.');
    }

    const publicId = payload.publicId;
    const providerPublicId = payload.providerPublicId;

    if (typeof publicId !== 'string' || publicId.trim().length === 0) {
      throw new Error('JourneyCreatedEvent payload requires publicId.');
    }

    if (
      typeof providerPublicId !== 'string' ||
      providerPublicId.trim().length === 0
    ) {
      throw new Error('JourneyCreatedEvent payload requires providerPublicId.');
    }

    // -------------------------------------------------------------------------
    // 3. Restore event
    // -------------------------------------------------------------------------

    return new JourneyCreatedEvent(
      metadata.aggregateId,
      publicId,
      providerPublicId,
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
   */
  protected getPayload(): Record<string, unknown> {
    return {
      ...this.getBasePayload(),
      publicId: this.publicId,
      providerPublicId: this.providerPublicId,
    };
  }
}
