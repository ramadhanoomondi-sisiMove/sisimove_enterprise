// -----------------------------------------------------------------------------
// OTP Challenge — Expired Domain Event
// -----------------------------------------------------------------------------

// -----------------------------------------------------------------------------
// Foundation
// -----------------------------------------------------------------------------

import type { EventMetadata } from '../../../../foundation/kernel/domain/domain-event';

// -----------------------------------------------------------------------------
// OTP Challenge
// -----------------------------------------------------------------------------

import { OtpChallengeDomainEvent } from './otp-challenge-domain.event';

// -----------------------------------------------------------------------------
// Event
// -----------------------------------------------------------------------------

/**
 * Raised when an OtpChallenge aggregate expires.
 *
 * The event records the OTP Challenge expiration using only security-approved,
 * non-secret event data.
 */
export class OtpChallengeExpiredEvent extends OtpChallengeDomainEvent {
  // ===========================================================================
  // Constructor
  // ===========================================================================

  public constructor(
    otpChallengeId: string,
    public readonly publicId: string,
    public readonly identityPublicId: string,
    public readonly type: string,
    public readonly status: string,
    expiresAt: Date,
    correlationId?: string,
    causationId?: string,
    eventVersion = 1,
    eventSchemaVersion = '1.0.0',
    restoredMetadata?: EventMetadata,
  ) {
    super(
      otpChallengeId,
      'OtpChallenge',
      'OtpChallengeExpired',
      correlationId,
      causationId,
      eventVersion,
      eventSchemaVersion,
      restoredMetadata,
    );

    this.expiresAt = new Date(expiresAt.getTime());

    Object.freeze(this);
  }

  // ===========================================================================
  // Properties
  // ===========================================================================

  public readonly expiresAt: Date;

  // ===========================================================================
  // Rehydration
  // ===========================================================================

  /**
   * Reconstructs an OtpChallengeExpiredEvent from persisted event metadata
   * and payload.
   *
   * The original event metadata is preserved during reconstruction.
   */
  public static rehydrate(
    metadata: EventMetadata,
    payload: Record<string, unknown>,
  ): OtpChallengeExpiredEvent {
    if (!metadata || typeof metadata !== 'object') {
      throw new Error(
        'OtpChallengeExpiredEvent rehydration requires metadata.',
      );
    }

    if (metadata.aggregateType !== 'OtpChallenge') {
      throw new Error(
        'OtpChallengeExpiredEvent requires aggregate type OtpChallenge.',
      );
    }

    if (metadata.eventName !== 'OtpChallengeExpired') {
      throw new Error(
        'OtpChallengeExpiredEvent received an invalid event name.',
      );
    }

    if (
      typeof metadata.aggregateId !== 'string' ||
      metadata.aggregateId.trim().length === 0
    ) {
      throw new Error(
        'OtpChallengeExpiredEvent requires a valid aggregate ID.',
      );
    }

    if (!Number.isInteger(metadata.eventVersion) || metadata.eventVersion < 1) {
      throw new Error(
        'OtpChallengeExpiredEvent requires a valid event version.',
      );
    }

    if (!payload || typeof payload !== 'object' || Array.isArray(payload)) {
      throw new Error('OtpChallengeExpiredEvent requires a valid payload.');
    }

    const publicId = payload.publicId;
    const identityPublicId = payload.identityPublicId;
    const type = payload.type;
    const status = payload.status;

    if (typeof publicId !== 'string' || publicId.trim().length === 0) {
      throw new Error('OtpChallengeExpiredEvent payload requires publicId.');
    }

    if (
      typeof identityPublicId !== 'string' ||
      identityPublicId.trim().length === 0
    ) {
      throw new Error(
        'OtpChallengeExpiredEvent payload requires identityPublicId.',
      );
    }

    if (typeof type !== 'string' || type.trim().length === 0) {
      throw new Error(
        'OtpChallengeExpiredEvent payload requires a valid type.',
      );
    }

    if (typeof status !== 'string' || status.trim().length === 0) {
      throw new Error(
        'OtpChallengeExpiredEvent payload requires a valid status.',
      );
    }

    const restoredExpiresAt =
      payload.expiresAt instanceof Date
        ? new Date(payload.expiresAt.getTime())
        : typeof payload.expiresAt === 'string' ||
            typeof payload.expiresAt === 'number'
          ? new Date(payload.expiresAt)
          : null;

    if (!restoredExpiresAt || Number.isNaN(restoredExpiresAt.getTime())) {
      throw new Error(
        'OtpChallengeExpiredEvent payload requires a valid expiresAt date.',
      );
    }

    return new OtpChallengeExpiredEvent(
      metadata.aggregateId,
      publicId,
      identityPublicId,
      type,
      status,
      restoredExpiresAt,
      metadata.correlationId,
      metadata.causationId,
      metadata.eventVersion,
      metadata.eventSchemaVersion,
      metadata,
    );
  }

  // ===========================================================================
  // Payload
  // ===========================================================================

  /**
   * Returns the event-specific payload.
   *
   * OTP Challenge aggregate identity remains in DomainEvent.metadata and is
   * therefore not duplicated in the event payload.
   *
   * Raw OTP values, OTP hashes, authentication credentials, and other
   * security-sensitive material are intentionally excluded.
   */
  protected getPayload(): Record<string, unknown> {
    return {
      ...this.getBasePayload(),
      publicId: this.publicId,
      identityPublicId: this.identityPublicId,
      type: this.type,
      status: this.status,
      expiresAt: this.expiresAt.toISOString(),
    };
  }
}
