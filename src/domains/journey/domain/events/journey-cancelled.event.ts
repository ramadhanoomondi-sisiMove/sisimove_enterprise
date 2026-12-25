// -----------------------------------------------------------------------------
// Path: src/domains/journey/domain/events/journey-cancelled.event.ts
// -----------------------------------------------------------------------------
//
// sisiMove — Journey Cancelled Event
//
// Raised when a Journey aggregate transitions to CANCELLED.
//
// Responsibilities:
// - Record the Journey cancellation timestamp.
// - Preserve Journey public identity in the event payload.
// - Record the optional cancellation reason.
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
 * Raised when a Journey aggregate is successfully cancelled.
 *
 * The event records the Journey transition to CANCELLED, its
 * associated cancellation timestamp, and optional cancellation reason.
 *
 * Aggregate identity remains in DomainEvent.metadata.
 */
export class JourneyCancelledEvent extends JourneyDomainEvent {
  // ---------------------------------------------------------------------------
  // Constructor
  // ---------------------------------------------------------------------------

  public constructor(
    journeyId: string,
    public readonly publicId: string,
    public readonly providerPublicId: string,
    cancelledAt: Date,
    public readonly reason: string | undefined,
    correlationId?: string,
    causationId?: string,
    eventVersion = 1,
    eventSchemaVersion = '1.0.0',
    restoredMetadata?: EventMetadata,
  ) {
    super(
      journeyId,
      'JourneyCancelled',
      correlationId,
      causationId,
      eventVersion,
      eventSchemaVersion,
      restoredMetadata,
    );

    this.cancelledAt = new Date(cancelledAt.getTime());

    Object.freeze(this);
  }

  // ---------------------------------------------------------------------------
  // Properties
  // ---------------------------------------------------------------------------

  public readonly cancelledAt: Date;

  // ---------------------------------------------------------------------------
  // Rehydration
  // ---------------------------------------------------------------------------

  /**
   * Reconstructs a JourneyCancelledEvent from persisted event metadata
   * and payload.
   *
   * The original event metadata is preserved during reconstruction.
   *
   * Rehydration never creates a new event identity.
   */
  public static rehydrate(
    metadata: EventMetadata,
    payload: Record<string, unknown>,
  ): JourneyCancelledEvent {
    // -------------------------------------------------------------------------
    // 1. Validate metadata
    // -------------------------------------------------------------------------

    if (!metadata || typeof metadata !== 'object') {
      throw new Error('JourneyCancelledEvent rehydration requires metadata.');
    }

    if (metadata.aggregateType !== 'Journey') {
      throw new Error('JourneyCancelledEvent requires aggregate type Journey.');
    }

    if (metadata.eventName !== 'JourneyCancelled') {
      throw new Error('JourneyCancelledEvent received an invalid event name.');
    }

    if (
      typeof metadata.aggregateId !== 'string' ||
      metadata.aggregateId.trim().length === 0
    ) {
      throw new Error('JourneyCancelledEvent requires a valid aggregate ID.');
    }

    if (!Number.isInteger(metadata.eventVersion) || metadata.eventVersion < 1) {
      throw new Error('JourneyCancelledEvent requires a valid event version.');
    }

    // -------------------------------------------------------------------------
    // 2. Validate payload
    // -------------------------------------------------------------------------

    if (!payload || typeof payload !== 'object' || Array.isArray(payload)) {
      throw new Error('JourneyCancelledEvent requires a valid payload.');
    }

    const publicId = payload.publicId;
    const providerPublicId = payload.providerPublicId;
    const cancelledAt = payload.cancelledAt;
    const reason = payload.reason;

    if (typeof publicId !== 'string' || publicId.trim().length === 0) {
      throw new Error('JourneyCancelledEvent payload requires publicId.');
    }

    if (
      typeof providerPublicId !== 'string' ||
      providerPublicId.trim().length === 0
    ) {
      throw new Error(
        'JourneyCancelledEvent payload requires providerPublicId.',
      );
    }

    // -------------------------------------------------------------------------
    // 3. Validate cancellation reason
    // -------------------------------------------------------------------------

    if (reason !== undefined && typeof reason !== 'string') {
      throw new Error(
        'JourneyCancelledEvent payload requires a valid cancellation reason.',
      );
    }

    // -------------------------------------------------------------------------
    // 4. Restore cancellation timestamp
    // -------------------------------------------------------------------------

    const restoredCancelledAt =
      cancelledAt instanceof Date
        ? new Date(cancelledAt.getTime())
        : typeof cancelledAt === 'string' || typeof cancelledAt === 'number'
          ? new Date(cancelledAt)
          : null;

    if (!restoredCancelledAt || Number.isNaN(restoredCancelledAt.getTime())) {
      throw new Error(
        'JourneyCancelledEvent payload requires a valid cancelledAt date.',
      );
    }

    // -------------------------------------------------------------------------
    // 5. Restore event
    // -------------------------------------------------------------------------

    return new JourneyCancelledEvent(
      metadata.aggregateId,
      publicId,
      providerPublicId,
      restoredCancelledAt,
      reason,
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
   *
   * An undefined cancellation reason is omitted during JSON serialization.
   */
  protected getPayload(): Record<string, unknown> {
    return {
      ...this.getBasePayload(),
      publicId: this.publicId,
      providerPublicId: this.providerPublicId,
      cancelledAt: this.cancelledAt.toISOString(),
      ...(this.reason !== undefined && {
        reason: this.reason,
      }),
    };
  }
}
