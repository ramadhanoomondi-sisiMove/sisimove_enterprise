// -----------------------------------------------------------------------------
// Authentication — Authenticated Domain Event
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
 * Raised when an Authentication aggregate successfully authenticates.
 *
 * The event records the successful authentication transition and the
 * associated authentication timestamp.
 *
 * Credentials, passwords, password hashes, raw tokens, and other sensitive
 * authentication material are intentionally excluded from the event payload.
 */
export class AuthenticationAuthenticatedEvent extends AuthenticationDomainEvent {
  // ---------------------------------------------------------------------------
  // Constructor
  // ---------------------------------------------------------------------------

  public constructor(
    authenticationId: string,
    public readonly publicId: string,
    public readonly identityPublicId: string,
    authenticatedAt: Date,
    correlationId?: string,
    causationId?: string,
    eventVersion = 1,
    eventSchemaVersion = '1.0.0',
    restoredMetadata?: EventMetadata,
  ) {
    super(
      authenticationId,
      'Authentication',
      'AuthenticationAuthenticated',
      correlationId,
      causationId,
      eventVersion,
      eventSchemaVersion,
      restoredMetadata,
    );

    this.authenticatedAt = new Date(authenticatedAt.getTime());

    Object.freeze(this);
  }

  // ---------------------------------------------------------------------------
  // Properties
  // ---------------------------------------------------------------------------

  public readonly authenticatedAt: Date;

  // ---------------------------------------------------------------------------
  // Rehydration
  // ---------------------------------------------------------------------------

  /**
   * Reconstructs an AuthenticationAuthenticatedEvent from persisted event
   * metadata and payload.
   *
   * The original event metadata is preserved during reconstruction.
   */
  public static rehydrate(
    metadata: EventMetadata,
    payload: Record<string, unknown>,
  ): AuthenticationAuthenticatedEvent {
    if (!metadata || typeof metadata !== 'object') {
      throw new Error(
        'AuthenticationAuthenticatedEvent rehydration requires metadata.',
      );
    }

    if (metadata.aggregateType !== 'Authentication') {
      throw new Error(
        'AuthenticationAuthenticatedEvent requires aggregate type Authentication.',
      );
    }

    if (metadata.eventName !== 'AuthenticationAuthenticated') {
      throw new Error(
        'AuthenticationAuthenticatedEvent received an invalid event name.',
      );
    }

    if (
      typeof metadata.aggregateId !== 'string' ||
      metadata.aggregateId.trim().length === 0
    ) {
      throw new Error(
        'AuthenticationAuthenticatedEvent requires a valid aggregate ID.',
      );
    }

    if (!Number.isInteger(metadata.eventVersion) || metadata.eventVersion < 1) {
      throw new Error(
        'AuthenticationAuthenticatedEvent requires a valid event version.',
      );
    }

    if (!payload || typeof payload !== 'object' || Array.isArray(payload)) {
      throw new Error(
        'AuthenticationAuthenticatedEvent requires a valid payload.',
      );
    }

    const publicId = payload.publicId;
    const identityPublicId = payload.identityPublicId;
    const authenticatedAt = payload.authenticatedAt;

    if (typeof publicId !== 'string' || publicId.trim().length === 0) {
      throw new Error(
        'AuthenticationAuthenticatedEvent payload requires publicId.',
      );
    }

    if (
      typeof identityPublicId !== 'string' ||
      identityPublicId.trim().length === 0
    ) {
      throw new Error(
        'AuthenticationAuthenticatedEvent payload requires identityPublicId.',
      );
    }

    const restoredAuthenticatedAt =
      authenticatedAt instanceof Date
        ? new Date(authenticatedAt.getTime())
        : typeof authenticatedAt === 'string' ||
            typeof authenticatedAt === 'number'
          ? new Date(authenticatedAt)
          : null;

    if (
      !restoredAuthenticatedAt ||
      Number.isNaN(restoredAuthenticatedAt.getTime())
    ) {
      throw new Error(
        'AuthenticationAuthenticatedEvent payload requires a valid authenticatedAt date.',
      );
    }

    return new AuthenticationAuthenticatedEvent(
      metadata.aggregateId,
      publicId,
      identityPublicId,
      restoredAuthenticatedAt,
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
      authenticatedAt: this.authenticatedAt.toISOString(),
    };
  }
}
