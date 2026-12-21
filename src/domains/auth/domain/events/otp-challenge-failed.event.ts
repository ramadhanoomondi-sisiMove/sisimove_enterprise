// -----------------------------------------------------------------------------
// OTP Challenge — Failed Domain Event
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
 * Raised when an OTP verification attempt fails.
 *
 * The event records the failed verification using only security-approved,
 * non-secret event data.
 */
export class OtpChallengeFailedEvent extends OtpChallengeDomainEvent {
  // ===========================================================================
  // Constructor
  // ===========================================================================

  public constructor(
    otpChallengeId: string,
    public readonly publicId: string,
    public readonly identityPublicId: string,
    public readonly type: string,
    public readonly status: string,
    failedAt: Date,
    public readonly attemptCount: number,
    correlationId?: string,
    causationId?: string,
    eventVersion = 1,
    eventSchemaVersion = '1.0.0',
    restoredMetadata?: EventMetadata,
  ) {
    super(
      otpChallengeId,
      'OtpChallenge',
      'OtpChallengeFailed',
      correlationId,
      causationId,
      eventVersion,
      eventSchemaVersion,
      restoredMetadata,
    );

    this.failedAt = new Date(failedAt.getTime());

    Object.freeze(this);
  }

  // ===========================================================================
  // Properties
  // ===========================================================================

  public readonly failedAt: Date;

  // ===========================================================================
  // Rehydration
  // ===========================================================================

  /**
   * Reconstructs an OtpChallengeFailedEvent from persisted event metadata
   * and payload.
   *
   * The original event metadata is preserved during reconstruction.
   */
  public static rehydrate(
    metadata: EventMetadata,
    payload: Record<string, unknown>,
  ): OtpChallengeFailedEvent {
    if (!metadata || typeof metadata !== 'object') {
      throw new Error('OtpChallengeFailedEvent rehydration requires metadata.');
    }

    if (metadata.aggregateType !== 'OtpChallenge') {
      throw new Error(
        'OtpChallengeFailedEvent requires aggregate type OtpChallenge.',
      );
    }

    if (metadata.eventName !== 'OtpChallengeFailed') {
      throw new Error(
        'OtpChallengeFailedEvent received an invalid event name.',
      );
    }

    if (
      typeof metadata.aggregateId !== 'string' ||
      metadata.aggregateId.trim().length === 0
    ) {
      throw new Error('OtpChallengeFailedEvent requires a valid aggregate ID.');
    }

    if (!Number.isInteger(metadata.eventVersion) || metadata.eventVersion < 1) {
      throw new Error(
        'OtpChallengeFailedEvent requires a valid event version.',
      );
    }

    if (!payload || typeof payload !== 'object' || Array.isArray(payload)) {
      throw new Error('OtpChallengeFailedEvent requires a valid payload.');
    }

    const publicId = payload.publicId;
    const identityPublicId = payload.identityPublicId;
    const type = payload.type;
    const status = payload.status;
    const failedAt = payload.failedAt;
    const attemptCount = payload.attemptCount;

    if (typeof publicId !== 'string' || publicId.trim().length === 0) {
      throw new Error('OtpChallengeFailedEvent payload requires publicId.');
    }

    if (
      typeof identityPublicId !== 'string' ||
      identityPublicId.trim().length === 0
    ) {
      throw new Error(
        'OtpChallengeFailedEvent payload requires identityPublicId.',
      );
    }

    if (typeof type !== 'string' || type.trim().length === 0) {
      throw new Error('OtpChallengeFailedEvent payload requires a valid type.');
    }

    if (typeof status !== 'string' || status.trim().length === 0) {
      throw new Error(
        'OtpChallengeFailedEvent payload requires a valid status.',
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
        'OtpChallengeFailedEvent payload requires a valid failedAt date.',
      );
    }

    if (!Number.isInteger(attemptCount) || (attemptCount as number) < 1) {
      throw new Error(
        'OtpChallengeFailedEvent payload requires a valid attemptCount.',
      );
    }

    return new OtpChallengeFailedEvent(
      metadata.aggregateId,
      publicId,
      identityPublicId,
      type,
      status,
      restoredFailedAt,
      attemptCount as number,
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
      failedAt: this.failedAt.toISOString(),
      attemptCount: this.attemptCount,
    };
  }
}
