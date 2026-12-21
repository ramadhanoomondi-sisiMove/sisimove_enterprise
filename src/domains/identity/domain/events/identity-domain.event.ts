// -----------------------------------------------------------------------------
// Identity Domain Event
// -----------------------------------------------------------------------------
//
// Base domain event for the Identity bounded context.
//
// The Identity domain contains multiple aggregate roots, including:
//
// - IdentityAggregate;
// - VerificationAggregate;
// - VerificationRequestAggregate;
// - RoleAggregate;
// - PermissionAggregate.
//
// Relationship entities such as IdentityRole and RolePermission may also emit
// domain events when their lifecycle represents meaningful domain behavior.
//
// This base event represents the aggregate that actually emitted the event.
// It does not represent a fictional parent IdentityAggregate.
//
// Aggregate identity is stored in the inherited DomainEvent metadata.
//
// Correlation and causation metadata are optional because not every domain
// operation originates from a message-driven or correlated application flow.
// -----------------------------------------------------------------------------

// -----------------------------------------------------------------------------
// Foundation
// -----------------------------------------------------------------------------

import {
  DomainEvent,
  type EventMetadata,
} from '../../../../foundation/kernel/domain/domain-event';

// -----------------------------------------------------------------------------
// Identity Domain Event
// -----------------------------------------------------------------------------

/**
 * Base domain event for the Identity bounded context.
 *
 * Every concrete event must explicitly identify the aggregate that emitted
 * the event through the inherited DomainEvent metadata.
 *
 * Restored metadata is supplied when reconstructing an existing event from
 * persisted event data. It preserves the original event identity and metadata.
 */
export abstract class IdentityDomainEvent extends DomainEvent {
  // ---------------------------------------------------------------------------
  // Constructor
  // ---------------------------------------------------------------------------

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

  // ---------------------------------------------------------------------------
  // Base Payload
  // ---------------------------------------------------------------------------

  /**
   * Returns the common payload shared by Identity domain events.
   *
   * Aggregate identity intentionally remains in DomainEvent.metadata and is
   * therefore not duplicated in every concrete event payload.
   */
  protected getBasePayload(): Record<string, unknown> {
    return {};
  }
}
