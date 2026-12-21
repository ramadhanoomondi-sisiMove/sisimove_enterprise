// -----------------------------------------------------------------------------
// OTP Challenge — Verified Domain Event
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
 * Raised when an OtpChallenge aggregate is successfully verified.
 *
 * The event records the successful OTP Challenge verification using only
 * security-approved, non-secret event data.
 */
export class OtpChallengeVerifiedEvent extends OtpChallengeDomainEvent {
  // ===========================================================================
  // Constructor
  // ===========================================================================

  public constructor(
    otpChallengeId: string,
    public readonly publicId: string,
    public readonly identityPublicId: string,
    public readonly type: string,
    public readonly status: string,
    verifiedAt: Date,
    correlationId?: string,
    causationId?: string,
    eventVersion = 1,
    eventSchemaVersion = '1.0.0',
    restoredMetadata?: EventMetadata,
  ) {
    super(
      otpChallengeId,
      'OtpChallenge',
      'OtpChallengeVerified',
      correlationId,
      causationId,
      eventVersion,
      eventSchemaVersion,
      restoredMetadata,
    );

    this.verifiedAt = new Date(verifiedAt.getTime());

    Object.freeze(this);
  }

  // ===========================================================================
  // Properties
  // ===========================================================================

  public readonly verifiedAt: Date;

  // ===========================================================================
  // Rehydration
  // ===========================================================================

  /**
   * Reconstructs an OtpChallengeVerifiedEvent from persisted event metadata
   * and payload.
   *
   * The original event metadata is preserved during reconstruction.
   */
  public static rehydrate(
    metadata: EventMetadata,
    payload: Record<string, unknown>,
  ): OtpChallengeVerifiedEvent {
    if (!metadata || typeof metadata !== 'object') {
      throw new Error(
        'OtpChallengeVerifiedEvent rehydration requires metadata.',
      );
    }

    if (metadata.aggregateType !== 'OtpChallenge') {
      throw new Error(
        'OtpChallengeVerifiedEvent requires aggregate type OtpChallenge.',
      );
    }

    if (metadata.eventName !== 'OtpChallengeVerified') {
      throw new Error(
        'OtpChallengeVerifiedEvent received an invalid event name.',
      );
    }

    if (
      typeof metadata.aggregateId !== 'string' ||
      metadata.aggregateId.trim().length === 0
    ) {
      throw new Error(
        'OtpChallengeVerifiedEvent requires a valid aggregate ID.',
      );
    }

    if (!Number.isInteger(metadata.eventVersion) || metadata.eventVersion < 1) {
      throw new Error(
        'OtpChallengeVerifiedEvent requires a valid event version.',
      );
    }

    if (!payload || typeof payload !== 'object' || Array.isArray(payload)) {
      throw new Error('OtpChallengeVerifiedEvent requires a valid payload.');
    }

    const publicId = payload.publicId;
    const identityPublicId = payload.identityPublicId;
    const type = payload.type;
    const status = payload.status;
    const verifiedAt = payload.verifiedAt;

    if (typeof publicId !== 'string' || publicId.trim().length === 0) {
      throw new Error('OtpChallengeVerifiedEvent payload requires publicId.');
    }

    if (
      typeof identityPublicId !== 'string' ||
      identityPublicId.trim().length === 0
    ) {
      throw new Error(
        'OtpChallengeVerifiedEvent payload requires identityPublicId.',
      );
    }

    if (typeof type !== 'string' || type.trim().length === 0) {
      throw new Error(
        'OtpChallengeVerifiedEvent payload requires a valid type.',
      );
    }

    if (typeof status !== 'string' || status.trim().length === 0) {
      throw new Error(
        'OtpChallengeVerifiedEvent payload requires a valid status.',
      );
    }

    const restoredVerifiedAt =
      verifiedAt instanceof Date
        ? new Date(verifiedAt.getTime())
        : typeof verifiedAt === 'string' || typeof verifiedAt === 'number'
          ? new Date(verifiedAt)
          : null;

    if (!restoredVerifiedAt || Number.isNaN(restoredVerifiedAt.getTime())) {
      throw new Error(
        'OtpChallengeVerifiedEvent payload requires a valid verifiedAt date.',
      );
    }

    return new OtpChallengeVerifiedEvent(
      metadata.aggregateId,
      publicId,
      identityPublicId,
      type,
      status,
      restoredVerifiedAt,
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
      verifiedAt: this.verifiedAt.toISOString(),
    };
  }
}
