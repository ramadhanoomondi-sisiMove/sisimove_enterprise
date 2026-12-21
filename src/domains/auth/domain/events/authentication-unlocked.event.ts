// -----------------------------------------------------------------------------
// Authentication — Unlocked Domain Event
// -----------------------------------------------------------------------------

// -----------------------------------------------------------------------------
// Foundation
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
 * Raised when a locked Authentication aggregate is unlocked.
 *
 * The event records the Authentication lifecycle transition from LOCKED
 * to ACTIVE.
 *
 * Security-sensitive authentication credentials are intentionally excluded
 * from the event payload.
 */
export class AuthenticationUnlockedEvent extends AuthenticationDomainEvent {
  // ---------------------------------------------------------------------------
  // Constructor
  // ---------------------------------------------------------------------------

  public constructor(
    authenticationId: string,
    public readonly publicId: string,
    public readonly identityPublicId: string,
    correlationId?: string,
    causationId?: string,
    eventVersion = 1,
    eventSchemaVersion = '1.0.0',
    restoredMetadata?: EventMetadata,
  ) {
    super(
      authenticationId,
      'Authentication',
      'AuthenticationUnlocked',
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
   * Reconstructs an AuthenticationUnlockedEvent from persisted event
   * metadata and payload.
   *
   * The original event metadata is preserved during reconstruction.
   */
  public static rehydrate(
    metadata: EventMetadata,
    payload: Record<string, unknown>,
  ): AuthenticationUnlockedEvent {
    if (!metadata || typeof metadata !== 'object') {
      throw new Error(
        'AuthenticationUnlockedEvent rehydration requires metadata.',
      );
    }

    if (metadata.aggregateType !== 'Authentication') {
      throw new Error(
        'AuthenticationUnlockedEvent requires aggregate type Authentication.',
      );
    }

    if (metadata.eventName !== 'AuthenticationUnlocked') {
      throw new Error(
        'AuthenticationUnlockedEvent received an invalid event name.',
      );
    }

    if (
      typeof metadata.aggregateId !== 'string' ||
      metadata.aggregateId.trim().length === 0
    ) {
      throw new Error(
        'AuthenticationUnlockedEvent requires a valid aggregate ID.',
      );
    }

    if (!Number.isInteger(metadata.eventVersion) || metadata.eventVersion < 1) {
      throw new Error(
        'AuthenticationUnlockedEvent requires a valid event version.',
      );
    }

    if (!payload || typeof payload !== 'object' || Array.isArray(payload)) {
      throw new Error('AuthenticationUnlockedEvent requires a valid payload.');
    }

    const publicId = payload.publicId;
    const identityPublicId = payload.identityPublicId;

    if (typeof publicId !== 'string' || publicId.trim().length === 0) {
      throw new Error('AuthenticationUnlockedEvent payload requires publicId.');
    }

    if (
      typeof identityPublicId !== 'string' ||
      identityPublicId.trim().length === 0
    ) {
      throw new Error(
        'AuthenticationUnlockedEvent payload requires identityPublicId.',
      );
    }

    return new AuthenticationUnlockedEvent(
      metadata.aggregateId,
      publicId,
      identityPublicId,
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
