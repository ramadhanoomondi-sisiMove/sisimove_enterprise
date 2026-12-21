// -----------------------------------------------------------------------------
// Authentication — Failed Domain Event
// -----------------------------------------------------------------------------

// -----------------------------------------------------------------------------
// Foundation
// -----------------------------------------------------------------------------

import type { EventMetadata } from '../../../../foundation/kernel/domain/domain-event';

// -----------------------------------------------------------------------------
// Authentication
// -----------------------------------------------------------------------------

import { AuthenticationDomainEvent } from './authentication-domain.event';

import { AuthenticationFailureReason } from '../value-objects/authentication-failure-reason.vo';

// -----------------------------------------------------------------------------
// Event
// -----------------------------------------------------------------------------

/**
 * Raised when an authentication attempt fails.
 *
 * The event records the domain-level failure reason and the resulting
 * authentication failure count.
 *
 * Sensitive authentication material is intentionally excluded.
 *
 * This event does not expose:
 *
 * - passwords;
 * - password hashes;
 * - raw credentials;
 * - OTP values;
 * - authentication tokens.
 */
export class AuthenticationFailedEvent extends AuthenticationDomainEvent {
  // ---------------------------------------------------------------------------
  // Constructor
  // ---------------------------------------------------------------------------

  public constructor(
    authenticationId: string,
    public readonly publicId: string,
    public readonly identityPublicId: string,
    public readonly reason: AuthenticationFailureReason,
    public readonly failedAuthenticationCount: number,
    failedAt: Date,
    correlationId?: string,
    causationId?: string,
    eventVersion = 1,
    eventSchemaVersion = '1.0.0',
    restoredMetadata?: EventMetadata,
  ) {
    super(
      authenticationId,
      'Authentication',
      'AuthenticationFailed',
      correlationId,
      causationId,
      eventVersion,
      eventSchemaVersion,
      restoredMetadata,
    );

    this.failedAt = new Date(failedAt.getTime());

    Object.freeze(this);
  }

  // ---------------------------------------------------------------------------
  // Properties
  // ---------------------------------------------------------------------------

  public readonly failedAt: Date;

  // ---------------------------------------------------------------------------
  // Rehydration
  // ---------------------------------------------------------------------------

  /**
   * Reconstructs an AuthenticationFailedEvent from persisted event metadata
   * and payload.
   *
   * The original event metadata is preserved during reconstruction.
   */
  public static rehydrate(
    metadata: EventMetadata,
    payload: Record<string, unknown>,
  ): AuthenticationFailedEvent {
    if (!metadata || typeof metadata !== 'object') {
      throw new Error(
        'AuthenticationFailedEvent rehydration requires metadata.',
      );
    }

    if (metadata.aggregateType !== 'Authentication') {
      throw new Error(
        'AuthenticationFailedEvent requires aggregate type Authentication.',
      );
    }

    if (metadata.eventName !== 'AuthenticationFailed') {
      throw new Error(
        'AuthenticationFailedEvent received an invalid event name.',
      );
    }

    if (
      typeof metadata.aggregateId !== 'string' ||
      metadata.aggregateId.trim().length === 0
    ) {
      throw new Error(
        'AuthenticationFailedEvent requires a valid aggregate ID.',
      );
    }

    if (!Number.isInteger(metadata.eventVersion) || metadata.eventVersion < 1) {
      throw new Error(
        'AuthenticationFailedEvent requires a valid event version.',
      );
    }

    if (!payload || typeof payload !== 'object' || Array.isArray(payload)) {
      throw new Error('AuthenticationFailedEvent requires a valid payload.');
    }

    const publicId = payload.publicId;
    const identityPublicId = payload.identityPublicId;
    const reasonValue = payload.reason;
    const failedAuthenticationCount = payload.failedAuthenticationCount;
    const failedAt = payload.failedAt;

    if (typeof publicId !== 'string' || publicId.trim().length === 0) {
      throw new Error('AuthenticationFailedEvent payload requires publicId.');
    }

    if (
      typeof identityPublicId !== 'string' ||
      identityPublicId.trim().length === 0
    ) {
      throw new Error(
        'AuthenticationFailedEvent payload requires identityPublicId.',
      );
    }

    if (typeof reasonValue !== 'string' || reasonValue.trim().length === 0) {
      throw new Error(
        'AuthenticationFailedEvent payload requires a valid reason.',
      );
    }

    // Reconstruct and validate the domain value object.
    const reason = AuthenticationFailureReason.create(reasonValue);

    if (
      !Number.isInteger(failedAuthenticationCount) ||
      (failedAuthenticationCount as number) < 1
    ) {
      throw new Error(
        'AuthenticationFailedEvent payload requires a valid failedAuthenticationCount.',
      );
    }

    const restoredFailedAt =
      failedAt instanceof Date
        ? new Date(failedAt.getTime())
        : typeof failedAt === 'string' || typeof failedAt === 'number'
          ? new Date(failedAt)
          : null;

    if (!restoredFailedAt || Number.isNaN(restoredFailedAt.getTime())) {
      throw new Error(
        'AuthenticationFailedEvent payload requires a valid failedAt date.',
      );
    }

    return new AuthenticationFailedEvent(
      metadata.aggregateId,
      publicId,
      identityPublicId,
      reason,
      failedAuthenticationCount as number,
      restoredFailedAt,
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
      reason: this.reason.value,
      failedAuthenticationCount: this.failedAuthenticationCount,
      failedAt: this.failedAt.toISOString(),
    };
  }
}
