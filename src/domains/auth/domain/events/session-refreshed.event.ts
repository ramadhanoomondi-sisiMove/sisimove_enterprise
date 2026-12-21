// -----------------------------------------------------------------------------
// Session — Refreshed Domain Event
// -----------------------------------------------------------------------------
//
// Raised when a Session successfully refreshes its authentication session.
//
// The event records the successful refresh and the resulting Session state.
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
// Token rotation is represented only through safe public identifiers.
//
// -----------------------------------------------------------------------------
//
// Event data:
//
// - Session public identity;
// - Identity public identity;
// - Session status;
// - lastActivityAt;
// - expiresAt;
// - replacedBySessionPublicId, when applicable.
//
// Aggregate internal identity remains in DomainEvent.metadata.
//
// -----------------------------------------------------------------------------
//
// Rehydration:
//
// - Restores persisted SessionRefreshedEvent instances.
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

type SessionRefreshedPayload = Record<string, unknown>;

// -----------------------------------------------------------------------------
// Helpers
// -----------------------------------------------------------------------------

function requireString(value: unknown, field: string): string {
  if (typeof value !== 'string' || value.trim().length === 0) {
    throw new Error(
      `Invalid SessionRefreshedEvent payload: ${field} must be a non-empty string`,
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
      `Invalid SessionRefreshedEvent payload: ${field} must be a valid date`,
    );
  }

  return date;
}

function optionalString(value: unknown, field: string): string | undefined {
  if (value === undefined || value === null) {
    return undefined;
  }

  if (typeof value !== 'string' || value.trim().length === 0) {
    throw new Error(
      `Invalid SessionRefreshedEvent payload: ${field} must be a non-empty string or undefined`,
    );
  }

  return value;
}

// -----------------------------------------------------------------------------
// Event
// -----------------------------------------------------------------------------

/**
 * Raised when a Session aggregate is successfully refreshed.
 *
 * The event records the resulting Session activity and expiration state
 * without exposing refresh-token material or authentication secrets.
 */
export class SessionRefreshedEvent extends SessionDomainEvent {
  // ===========================================================================
  // Constructor
  // ===========================================================================

  public constructor(
    sessionId: string,
    public readonly publicId: string,
    public readonly identityPublicId: string,
    public readonly status: string,
    public readonly lastActivityAt: Date,
    public readonly expiresAt: Date,
    public readonly replacedBySessionPublicId: string | undefined,
    correlationId?: string,
    causationId?: string,
    restoredMetadata?: EventMetadata,
  ) {
    super(
      sessionId,
      'Session',
      'SessionRefreshed',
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
   * Reconstructs a persisted SessionRefreshedEvent.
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
    payload: SessionRefreshedPayload,
  ): SessionRefreshedEvent {
    if (
      metadata.aggregateType !== 'Session' ||
      metadata.eventName !== 'SessionRefreshed'
    ) {
      throw new Error(
        'Cannot rehydrate SessionRefreshedEvent: event metadata identity mismatch',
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

    const lastActivityAt = requireDate(
      payload.lastActivityAt,
      'lastActivityAt',
    );

    const expiresAt = requireDate(payload.expiresAt, 'expiresAt');

    const replacedBySessionPublicId = optionalString(
      payload.replacedBySessionPublicId,
      'replacedBySessionPublicId',
    );

    return new SessionRefreshedEvent(
      sessionId,
      publicId,
      identityPublicId,
      status,
      lastActivityAt,
      expiresAt,
      replacedBySessionPublicId,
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
   * Refresh-token material and other authentication secrets are intentionally
   * excluded.
   */
  protected getPayload(): Record<string, unknown> {
    return {
      ...this.getBasePayload(),
      publicId: this.publicId,
      identityPublicId: this.identityPublicId,
      status: this.status,
      lastActivityAt: this.lastActivityAt,
      expiresAt: this.expiresAt,
      replacedBySessionPublicId: this.replacedBySessionPublicId,
    };
  }
}
