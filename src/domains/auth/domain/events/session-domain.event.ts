// -----------------------------------------------------------------------------
// Session — Domain Event
// -----------------------------------------------------------------------------

import {
  DomainEvent,
  type EventMetadata,
} from '../../../../foundation/kernel/domain/domain-event';

// -----------------------------------------------------------------------------
// Session Domain Event
// -----------------------------------------------------------------------------

export abstract class SessionDomainEvent extends DomainEvent {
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

  /**
   * Returns the common payload shared by Session domain events.
   *
   * Aggregate identity remains in DomainEvent.metadata.
   */
  protected getBasePayload(): Record<string, unknown> {
    return {};
  }
}
