// -----------------------------------------------------------------------------
// Notification — Domain Event
// -----------------------------------------------------------------------------
//
// Base domain event for the Notification bounded context.
//
// Notification contains two aggregate roots:
//
// NotificationAggregate
// ├── NotificationEntity
// └── NotificationDeliveryEntity[]
//
// NotificationPreferenceAggregate
// └── NotificationPreferenceEntity
//
// This base event establishes the common Notification domain-event boundary.
//
// -----------------------------------------------------------------------------
//
// Responsibilities:
//
// - provide the common base for Notification domain events;
// - represent events emitted by Notification aggregate roots;
// - preserve aggregate identity through DomainEvent metadata;
// - preserve correlation and causation metadata;
// - preserve original metadata during event rehydration;
// - provide a common payload extension point;
// - maintain event version and schema-version metadata;
// - establish the Notification event boundary;
// - keep event payloads independent of persistence models.
//
// -----------------------------------------------------------------------------
//
// Persistence boundary:
//
// NotificationDomainEvent must not contain:
//
// - Prisma models;
// - Prisma enums;
// - database clients;
// - repository implementations;
// - database foreign keys;
// - persistence-specific metadata.
//
// Infrastructure is responsible for translating domain events into transport
// or integration representations where required.
//
// -----------------------------------------------------------------------------

// -----------------------------------------------------------------------------
// Foundation
// -----------------------------------------------------------------------------

import {
  DomainEvent,
  type EventMetadata,
} from '../../../../foundation/kernel/domain/domain-event';

// =============================================================================
// Notification Domain Event
// =============================================================================

/**
 * Base domain event for the Notification bounded context.
 *
 * Aggregate identity remains in the inherited DomainEvent metadata.
 */
export abstract class NotificationDomainEvent extends DomainEvent {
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
   * Returns the common payload shared by Notification domain events.
   *
   * Aggregate identity remains in DomainEvent.metadata and is therefore not
   * duplicated in the event payload.
   *
   * Concrete Notification events should extend this payload with only the
   * domain data required by their specific event contract.
   */
  protected getBasePayload(): Record<string, unknown> {
    return {};
  }
}
