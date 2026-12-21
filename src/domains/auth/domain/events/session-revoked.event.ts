// -----------------------------------------------------------------------------
// Session — Revoked Domain Event
// -----------------------------------------------------------------------------

// -----------------------------------------------------------------------------
// Foundation
// -----------------------------------------------------------------------------

import type { EventMetadata } from '../../../../foundation/kernel/domain/domain-event';

// -----------------------------------------------------------------------------
// Session
// -----------------------------------------------------------------------------

import { SessionDomainEvent } from './session-domain.event';

import {
  SessionRevocationReason,
  type SessionRevocationReasonValue,
} from '../value-objects/session-revocation-reason.vo';

// -----------------------------------------------------------------------------
// Payload Types
// -----------------------------------------------------------------------------

type SessionRevokedPayload = Record<string, unknown>;

// -----------------------------------------------------------------------------
// Helpers
// -----------------------------------------------------------------------------

function requireString(value: unknown, field: string): string {
  if (typeof value !== 'string' || value.trim().length === 0) {
    throw new Error(
      `Invalid SessionRevokedEvent payload: ${field} must be a non-empty string`,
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
      `Invalid SessionRevokedEvent payload: ${field} must be a valid date`,
    );
  }

  return date;
}

// -----------------------------------------------------------------------------
// Revocation Reason Rehydration
// -----------------------------------------------------------------------------

const VALID_REVOCATION_REASONS: ReadonlySet<string> = new Set([
  SessionRevocationReason.USER_LOGOUT,
  SessionRevocationReason.PASSWORD_CHANGED,
  SessionRevocationReason.PASSWORD_RESET,
  SessionRevocationReason.ACCOUNT_LOCKED,
  SessionRevocationReason.ACCOUNT_DISABLED,
  SessionRevocationReason.DEVICE_REVOKED,
  SessionRevocationReason.TOKEN_REUSE,
  SessionRevocationReason.SESSION_EXPIRED,
  SessionRevocationReason.SYSTEM,
]);

function rehydrateRevocationReason(value: unknown): SessionRevocationReason {
  if (typeof value !== 'string' || !VALID_REVOCATION_REASONS.has(value)) {
    throw new Error(
      `Invalid SessionRevokedEvent payload: unsupported revokedReason: ${String(value)}`,
    );
  }

  return SessionRevocationReason.create(value as SessionRevocationReasonValue);
}

// -----------------------------------------------------------------------------
// Event
// -----------------------------------------------------------------------------

/**
 * Raised when a Session aggregate is revoked.
 *
 * The event records the Session revocation transition without exposing
 * refresh-token material or other authentication secrets.
 */
export class SessionRevokedEvent extends SessionDomainEvent {
  // ===========================================================================
  // Constructor
  // ===========================================================================

  public constructor(
    sessionId: string,
    public readonly publicId: string,
    public readonly identityPublicId: string,
    public readonly status: string,
    public readonly revokedAt: Date,
    public readonly revokedReason: SessionRevocationReason,
    correlationId?: string,
    causationId?: string,
    restoredMetadata?: EventMetadata,
  ) {
    super(
      sessionId,
      'Session',
      'SessionRevoked',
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
   * Reconstructs a persisted SessionRevokedEvent.
   *
   * Original event metadata is preserved.
   */
  public static rehydrate(
    metadata: EventMetadata,
    payload: SessionRevokedPayload,
  ): SessionRevokedEvent {
    if (
      metadata.aggregateType !== 'Session' ||
      metadata.eventName !== 'SessionRevoked'
    ) {
      throw new Error(
        'Cannot rehydrate SessionRevokedEvent: event metadata identity mismatch',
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

    const revokedAt = requireDate(payload.revokedAt, 'revokedAt');

    const revokedReason = rehydrateRevocationReason(payload.revokedReason);

    return new SessionRevokedEvent(
      sessionId,
      publicId,
      identityPublicId,
      status,
      revokedAt,
      revokedReason,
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
   * Session aggregate identity remains in DomainEvent.metadata.
   * Security-sensitive session credentials are intentionally excluded.
   */
  protected getPayload(): Record<string, unknown> {
    return {
      ...this.getBasePayload(),
      publicId: this.publicId,
      identityPublicId: this.identityPublicId,
      status: this.status,
      revokedAt: this.revokedAt,
      revokedReason: this.revokedReason.toString(),
    };
  }
}
