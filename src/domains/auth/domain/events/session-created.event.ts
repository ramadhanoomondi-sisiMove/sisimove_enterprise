// -----------------------------------------------------------------------------
// Session — Session Created Event
// -----------------------------------------------------------------------------
//
// Published when a Session aggregate successfully records session creation.
//
// Security:
// - Contains only safe public identifiers and lifecycle information.
// - Never exposes refresh tokens, token hashes, credentials or other secrets.
//
// Rehydration:
// - Restores persisted events without generating a new event identity.
// - Preserves the original event metadata.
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

type SessionCreatedPayload = Record<string, unknown>;

// -----------------------------------------------------------------------------
// Helpers
// -----------------------------------------------------------------------------

function requireString(value: unknown, field: string): string {
  if (typeof value !== 'string' || value.trim().length === 0) {
    throw new Error(
      `Invalid SessionCreatedEvent payload: ${field} must be a non-empty string`,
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
      `Invalid SessionCreatedEvent payload: ${field} must be a valid date`,
    );
  }

  return date;
}

function optionalString(value: unknown, field: string): string | undefined {
  if (value === undefined || value === null) {
    return undefined;
  }

  if (typeof value !== 'string') {
    throw new Error(
      `Invalid SessionCreatedEvent payload: ${field} must be a string or undefined`,
    );
  }

  return value;
}

// -----------------------------------------------------------------------------
// Session Created Event
// -----------------------------------------------------------------------------

export class SessionCreatedEvent extends SessionDomainEvent {
  public constructor(
    sessionId: string,
    public readonly publicId: string,
    public readonly identityPublicId: string,
    public readonly devicePublicId: string | undefined,
    public readonly status: string,
    public readonly authenticatedAt: Date,
    public readonly expiresAt: Date,
    correlationId?: string,
    causationId?: string,
    restoredMetadata?: EventMetadata,
  ) {
    super(
      sessionId,
      'Session',
      'SessionCreated',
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
   * Reconstructs a persisted SessionCreatedEvent.
   *
   * The original event metadata is preserved, including:
   * - eventId
   * - eventTimestamp
   * - correlationId
   * - causationId
   * - eventVersion
   * - eventSchemaVersion
   * - producerPlatform
   */
  public static rehydrate(
    metadata: EventMetadata,
    payload: SessionCreatedPayload,
  ): SessionCreatedEvent {
    if (
      metadata.aggregateType !== 'Session' ||
      metadata.eventName !== 'SessionCreated'
    ) {
      throw new Error(
        'Cannot rehydrate SessionCreatedEvent: event metadata identity mismatch',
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

    const devicePublicId = optionalString(
      payload.devicePublicId,
      'devicePublicId',
    );

    const authenticatedAt = requireDate(
      payload.authenticatedAt,
      'authenticatedAt',
    );

    const expiresAt = requireDate(payload.expiresAt, 'expiresAt');

    return new SessionCreatedEvent(
      sessionId,
      publicId,
      identityPublicId,
      devicePublicId,
      status,
      authenticatedAt,
      expiresAt,
      metadata.correlationId,
      metadata.causationId,
      metadata,
    );
  }

  // ===========================================================================
  // Event Payload
  // ===========================================================================

  protected getPayload(): Record<string, unknown> {
    return {
      ...this.getBasePayload(),
      publicId: this.publicId,
      identityPublicId: this.identityPublicId,
      devicePublicId: this.devicePublicId,
      status: this.status,
      authenticatedAt: this.authenticatedAt,
      expiresAt: this.expiresAt,
    };
  }
}
