// -----------------------------------------------------------------------------
// Authentication — Activated Domain Event
// -----------------------------------------------------------------------------

// -----------------------------------------------------------------------------
// Foundation — Domain Events
// -----------------------------------------------------------------------------

import type { EventMetadata } from '../../../../foundation/kernel/domain/domain-event';

// -----------------------------------------------------------------------------
// Authentication
// -----------------------------------------------------------------------------

import { AuthenticationDomainEvent } from './authentication-domain.event';

// -----------------------------------------------------------------------------
// Event
// -----------------------------------------------------------------------------

/**
 * Raised when an Authentication aggregate is activated.
 *
 * This event records the Authentication lifecycle transition from a
 * non-active state to ACTIVE.
 *
 * Security-sensitive authentication credentials are intentionally excluded
 * from the event payload.
 */
export class AuthenticationActivatedEvent extends AuthenticationDomainEvent {
  // ---------------------------------------------------------------------------
  // Constructor
  // ---------------------------------------------------------------------------

  public constructor(
    authenticationId: string,
    public readonly publicId: string,
    public readonly identityPublicId: string,
    correlationId: string,
    causationId?: string,
    eventVersion = 1,
    eventSchemaVersion = '1.0.0',
    restoredMetadata?: EventMetadata,
  ) {
    super(
      authenticationId,
      'Authentication',
      'AuthenticationActivated',
      correlationId,
      causationId,
      eventVersion,
      eventSchemaVersion,
      restoredMetadata,
    );

    this.publicId = publicId;
    this.identityPublicId = identityPublicId;

    Object.freeze(this);
  }

  // ---------------------------------------------------------------------------
  // Rehydration
  // ---------------------------------------------------------------------------

  /**
   * Rehydrates an AuthenticationActivatedEvent from its persisted metadata
   * and payload.
   *
   * Rehydration preserves the original event identity, timestamp,
   * correlation ID, causation ID, version and producer metadata.
   *
   * Rehydration never creates a new event identity.
   */
  public static rehydrate(
    metadata: EventMetadata,
    payload: Record<string, unknown>,
  ): AuthenticationActivatedEvent {
    // -------------------------------------------------------------------------
    // 1. Validate metadata
    // -------------------------------------------------------------------------

    if (metadata === undefined || metadata === null) {
      throw new Error('AuthenticationActivated event metadata is required.');
    }

    if (
      metadata.aggregateType !== 'Authentication' ||
      metadata.eventName !== 'AuthenticationActivated'
    ) {
      throw new Error('Invalid metadata for AuthenticationActivated event.');
    }

    if (
      typeof metadata.aggregateId !== 'string' ||
      metadata.aggregateId.trim().length === 0
    ) {
      throw new Error(
        'Invalid aggregate ID for AuthenticationActivated event.',
      );
    }

    if (!Number.isInteger(metadata.eventVersion) || metadata.eventVersion < 1) {
      throw new Error(
        'Invalid event version for AuthenticationActivated event.',
      );
    }

    // -------------------------------------------------------------------------
    // 2. Validate payload
    // -------------------------------------------------------------------------

    if (payload === undefined || payload === null) {
      throw new Error('AuthenticationActivated event payload is required.');
    }

    const publicId = payload.publicId;
    const identityPublicId = payload.identityPublicId;

    if (
      typeof publicId !== 'string' ||
      publicId.trim().length === 0 ||
      typeof identityPublicId !== 'string' ||
      identityPublicId.trim().length === 0
    ) {
      throw new Error('Invalid payload for AuthenticationActivated event.');
    }

    // -------------------------------------------------------------------------
    // 3. Restore event
    // -------------------------------------------------------------------------

    return new AuthenticationActivatedEvent(
      metadata.aggregateId,
      publicId,
      identityPublicId,
      metadata.correlationId ?? '',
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
   * Aggregate identity remains in DomainEvent.metadata and is therefore not
   * duplicated in the event payload.
   */
  protected getPayload(): Record<string, unknown> {
    return {
      ...this.getBasePayload(),
      publicId: this.publicId,
      identityPublicId: this.identityPublicId,
    };
  }
}
