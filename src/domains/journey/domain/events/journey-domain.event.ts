// -----------------------------------------------------------------------------
// Path: src/domains/journey/domain/events/journey-domain.event.ts
// -----------------------------------------------------------------------------
//
// sisiMove — Journey Domain Event
//
// Base domain event for the Journey bounded context.
//
// Journey is an independent aggregate root.
//
// Responsibilities:
// - Establish Journey aggregate identity.
// - Standardize Journey event metadata.
// - Support persisted event rehydration.
// - Provide a common payload foundation for Journey events.
// - Preserve original event metadata during rehydration.
//
// Aggregate identity is stored exclusively in DomainEvent.metadata.
//
// -----------------------------------------------------------------------------

// -----------------------------------------------------------------------------
// Foundation
// -----------------------------------------------------------------------------

import type { EventMetadata } from '../../../../foundation/kernel/domain/domain-event';

import { DomainEvent } from '../../../../foundation/kernel/domain/domain-event';

// -----------------------------------------------------------------------------
// Journey Domain Event
// -----------------------------------------------------------------------------

/**
 * Base domain event for the Journey bounded context.
 *
 * Journey events are emitted by the Journey aggregate.
 *
 * Aggregate identity is represented through the inherited DomainEvent
 * metadata and is therefore not duplicated in the event payload.
 *
 * Concrete Journey events are responsible for freezing their completed
 * instances after subclass initialization.
 */
export abstract class JourneyDomainEvent extends DomainEvent {
  // ---------------------------------------------------------------------------
  // Constructor
  // ---------------------------------------------------------------------------

  protected constructor(
    journeyId: string,
    eventName: string,
    correlationId?: string,
    causationId?: string,
    eventVersion = 1,
    eventSchemaVersion = '1.0.0',
    restoredMetadata?: EventMetadata,
  ) {
    super(
      journeyId,
      'Journey',
      eventName,
      correlationId,
      causationId,
      eventVersion,
      eventSchemaVersion,
      'SisiMove Enterprise',
      restoredMetadata,
    );
  }

  // ---------------------------------------------------------------------------
  // Base Payload
  // ---------------------------------------------------------------------------

  /**
   * Returns the common payload shared by Journey domain events.
   *
   * Aggregate identity remains in DomainEvent.metadata.
   *
   * Concrete events include their relevant Journey-specific public identifiers
   * and event data in their own getPayload() implementations.
   */
  protected getBasePayload(): Record<string, unknown> {
    return {};
  }
}
