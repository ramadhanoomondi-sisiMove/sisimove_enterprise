// -----------------------------------------------------------------------------
// Session — Expired Domain Event
// -----------------------------------------------------------------------------
//
// Raised when a Session aggregate reaches its expiration boundary.
//
// The event records the Session lifecycle transition to EXPIRED.
//
// -----------------------------------------------------------------------------
//
// Aggregate:
//
// SessionAggregate
// └── SessionEntity
//
// -----------------------------------------------------------------------------
//
// Security boundary:
//
// This event intentionally excludes:
//
// - raw refresh tokens;
// - refreshTokenHash;
// - access tokens;
// - token-family secrets;
// - authentication credentials;
// - other security-sensitive authentication material.
//
// -----------------------------------------------------------------------------
//
// Event data:
//
// - Session public identity;
// - Identity public identity;
// - Session status;
// - expiration timestamp.
//
// Aggregate internal identity remains in DomainEvent.metadata.
//
// -----------------------------------------------------------------------------
//
// Rehydration:
//
// - Restores persisted SessionExpiredEvent instances.
// - Preserves the original event metadata.
// - Supports Date objects and serialized ISO date strings.
//
// -----------------------------------------------------------------------------

// -----------------------------------------------------------------------------
// Foundation
// -----------------------------------------------------------------------------

import type { EventMetadata } from '../../../../foundation/kernel/domain/domain-event';

// -----------------------------------------------------------------------------
// Session
// -----------------------------------------------------------------------------

import { SessionDomainEvent } from './session-domain.event';

// -----------------------------------------------------------------------------
// Payload Types
// -----------------------------------------------------------------------------

type SessionExpiredPayload = Record<string, unknown>;

// -----------------------------------------------------------------------------
// Helpers
// -----------------------------------------------------------------------------

function requireString(value: unknown, field: string): string {
  if (typeof value !== 'string' || value.trim().length === 0) {
    throw new Error(
      `Invalid SessionExpiredEvent payload: ${field} must be a non-empty string`,
    );
  }

  return value;
}

function requireDate(value: unknown, field: string): Date {
  const date =
    value instanceof Date
      ? new Date(value.getTime())
      : typeof value === 'string'
        ? new Date(value)
        : null;

  if (date === null || Number.isNaN(date.getTime())) {
    throw new Error(
      `Invalid SessionExpiredEvent payload: ${field} must be a valid date`,
    );
  }

  return date;
}

// -----------------------------------------------------------------------------
// Event
// -----------------------------------------------------------------------------

/**
 * Raised when a Session aggregate expires.
 *
 * The event records the Session expiration transition without exposing
 * refresh-token material or other authentication secrets.
 */
export class SessionExpiredEvent extends SessionDomainEvent {
  // ===========================================================================
  // Constructor
  // ===========================================================================

  public constructor(
    sessionId: string,
    public readonly publicId: string,
    public readonly identityPublicId: string,
    public readonly status: string,
    public readonly expiresAt: Date,
    correlationId?: string,
    causationId?: string,
    restoredMetadata?: EventMetadata,
  ) {
    super(
      sessionId,
      'Session',
      'SessionExpired',
      correlationId,
      causationId,
      1,
      '1.0.0',
      restoredMetadata,
    );

    Object.freeze(this);
  }

  // ===========================================================================
  // Rehydration
  // ===========================================================================

  /**
   * Reconstructs a persisted SessionExpiredEvent.
   *
   * Original metadata is preserved, including:
   *
   * - eventId;
   * - eventTimestamp;
   * - correlationId;
   * - causationId;
   * - eventVersion;
   * - eventSchemaVersion;
   * - producerPlatform.
   */
  public static rehydrate(
    metadata: EventMetadata,
    payload: SessionExpiredPayload,
  ): SessionExpiredEvent {
    if (
      metadata.aggregateType !== 'Session' ||
      metadata.eventName !== 'SessionExpired'
    ) {
      throw new Error(
        'Cannot rehydrate SessionExpiredEvent: event metadata identity mismatch',
      );
    }

    const sessionId = requireString(
      metadata.aggregateId,
      'metadata.aggregateId',
    );

    const publicId = requireString(payload.publicId, 'publicId');

    const identityPublicId = requireString(
      payload.identityPublicId,
      'identityPublicId',
    );

    const status = requireString(payload.status, 'status');

    const expiresAt = requireDate(payload.expiresAt, 'expiresAt');

    return new SessionExpiredEvent(
      sessionId,
      publicId,
      identityPublicId,
      status,
      expiresAt,
      metadata.correlationId,
      metadata.causationId,
      metadata,
    );
  }

  // ===========================================================================
  // Payload
  // ===========================================================================

  /**
   * Returns the event-specific payload.
   *
   * Session aggregate identity remains in DomainEvent.metadata and is
   * therefore not duplicated in the event payload.
   *
   * Security-sensitive session credentials are intentionally excluded.
   */
  protected getPayload(): Record<string, unknown> {
    return {
      ...this.getBasePayload(),
      publicId: this.publicId,
      identityPublicId: this.identityPublicId,
      status: this.status,
      expiresAt: this.expiresAt,
    };
  }
}
