// -----------------------------------------------------------------------------
// Session — Token Reuse Detected Domain Event
// -----------------------------------------------------------------------------
//
// Raised when a previously used or invalidated refresh-token family is
// presented again.
//
// This event represents a security-relevant Session aggregate event.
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
// - token values;
// - token hashes.
//
// The event identifies the affected Session and token family only through
// opaque public identifiers.
//
// -----------------------------------------------------------------------------
//
// Event data:
//
// - Session public identity;
// - Identity public identity;
// - token-family public identity;
// - Session status;
// - detection timestamp.
//
// Aggregate internal identity remains in DomainEvent.metadata.
//
// -----------------------------------------------------------------------------
//
// Rehydration:
//
// - Restores persisted SessionTokenReuseDetectedEvent instances.
// - Preserves original event metadata.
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

type SessionTokenReuseDetectedPayload = Record<string, unknown>;

// -----------------------------------------------------------------------------
// Helpers
// -----------------------------------------------------------------------------

function requireString(value: unknown, field: string): string {
  if (typeof value !== 'string' || value.trim().length === 0) {
    throw new Error(
      `Invalid SessionTokenReuseDetectedEvent payload: ${field} must be a non-empty string`,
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
      `Invalid SessionTokenReuseDetectedEvent payload: ${field} must be a valid date`,
    );
  }

  return date;
}

// -----------------------------------------------------------------------------
// Event
// -----------------------------------------------------------------------------

/**
 * Raised when refresh-token reuse is detected for a Session.
 *
 * The event records the security-relevant detection without exposing the
 * reused token, its hash, or any other authentication secret.
 */
export class SessionTokenReuseDetectedEvent extends SessionDomainEvent {
  // ===========================================================================
  // Constructor
  // ===========================================================================

  public constructor(
    sessionId: string,
    public readonly publicId: string,
    public readonly identityPublicId: string,
    public readonly tokenFamilyPublicId: string,
    public readonly status: string,
    public readonly detectedAt: Date,
    correlationId?: string,
    causationId?: string,
    restoredMetadata?: EventMetadata,
  ) {
    super(
      sessionId,
      'Session',
      'SessionTokenReuseDetected',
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
   * Reconstructs a persisted SessionTokenReuseDetectedEvent.
   *
   * Original event metadata is preserved, including:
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
    payload: SessionTokenReuseDetectedPayload,
  ): SessionTokenReuseDetectedEvent {
    if (
      metadata.aggregateType !== 'Session' ||
      metadata.eventName !== 'SessionTokenReuseDetected'
    ) {
      throw new Error(
        'Cannot rehydrate SessionTokenReuseDetectedEvent: event metadata identity mismatch',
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

    const tokenFamilyPublicId = requireString(
      payload.tokenFamilyPublicId,
      'tokenFamilyPublicId',
    );

    const status = requireString(payload.status, 'status');

    const detectedAt = requireDate(payload.detectedAt, 'detectedAt');

    return new SessionTokenReuseDetectedEvent(
      sessionId,
      publicId,
      identityPublicId,
      tokenFamilyPublicId,
      status,
      detectedAt,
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
   * Refresh-token material and authentication secrets are intentionally
   * excluded.
   */
  protected getPayload(): Record<string, unknown> {
    return {
      ...this.getBasePayload(),
      publicId: this.publicId,
      identityPublicId: this.identityPublicId,
      tokenFamilyPublicId: this.tokenFamilyPublicId,
      status: this.status,
      detectedAt: this.detectedAt,
    };
  }
}
