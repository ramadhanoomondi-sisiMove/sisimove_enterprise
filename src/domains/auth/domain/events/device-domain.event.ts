// -----------------------------------------------------------------------------
// Device — Domain Event
// -----------------------------------------------------------------------------

// -----------------------------------------------------------------------------
// Foundation
// -----------------------------------------------------------------------------

import type { EventMetadata } from '../../../../foundation/kernel/domain/domain-event';

import { DomainEvent } from '../../../../foundation/kernel/domain/domain-event';

// -----------------------------------------------------------------------------
// Device Domain Event
// -----------------------------------------------------------------------------

/**
 * Base domain event for the Device aggregate.
 *
 * Device is an independent aggregate root within the Authentication bounded
 * context.
 *
 * The Authentication bounded context contains multiple independent aggregate
 * roots. This event base therefore represents the concrete Device aggregate
 * that actually emitted the event.
 *
 * Aggregate identity remains in the inherited DomainEvent metadata.
 */
export abstract class DeviceDomainEvent extends DomainEvent {
  // ===========================================================================
  // Constructor
  // ===========================================================================

  protected constructor(
    aggregateId: string,
    aggregateType: string,
    eventName: string,
    correlationId?: string,
    causationId?: string,
    eventVersion = 1,
    eventSchemaVersion = '1.0.0',
    restoredMetadata?: EventMetadata,
  ) {
    super(
      aggregateId,
      aggregateType,
      eventName,
      correlationId,
      causationId,
      eventVersion,
      eventSchemaVersion,
      'SisiMove Enterprise',
      restoredMetadata,
    );
  }

  // ===========================================================================
  // Base Payload
  // ===========================================================================

  /**
   * Returns the common payload shared by Device domain events.
   *
   * Aggregate identity remains in DomainEvent.metadata and is therefore not
   * duplicated in the event payload.
   *
   * Concrete Device events should extend this payload with only the data
   * required by their specific domain event.
   *
   * Security-sensitive authentication material and other secrets must never
   * be included.
   */
  protected getBasePayload(): Record<string, unknown> {
    return {};
  }
}
