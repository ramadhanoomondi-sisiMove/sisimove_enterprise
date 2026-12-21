// -----------------------------------------------------------------------------
// OTP Challenge — Domain Event
// -----------------------------------------------------------------------------

// -----------------------------------------------------------------------------
// Foundation
// -----------------------------------------------------------------------------

import type { EventMetadata } from '../../../../foundation/kernel/domain/domain-event';

import { DomainEvent } from '../../../../foundation/kernel/domain/domain-event';

// -----------------------------------------------------------------------------
// OTP Challenge Domain Event
// -----------------------------------------------------------------------------

/**
 * Base domain event for the OtpChallenge aggregate.
 *
 * OtpChallenge is an independent aggregate root within the Authentication
 * bounded context.
 *
 * The Authentication bounded context contains multiple independent aggregate
 * roots. This event base therefore represents the concrete OtpChallenge
 * aggregate that actually emitted the event.
 *
 * Aggregate identity remains in the inherited DomainEvent metadata.
 *
 * Security-sensitive OTP and authentication material must never be included
 * in concrete event payloads.
 */
export abstract class OtpChallengeDomainEvent extends DomainEvent {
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
   * Returns the common payload shared by OtpChallenge domain events.
   *
   * Aggregate identity remains in DomainEvent.metadata and is therefore not
   * duplicated in the event payload.
   *
   * Concrete OtpChallenge events should extend this payload with only the
   * data required by their specific domain event.
   *
   * Raw OTP values, OTP hashes, authentication credentials, tokens,
   * cryptographic secrets, and other security-sensitive material must never
   * be included.
   */
  protected getBasePayload(): Record<string, unknown> {
    return {};
  }
}
