// -----------------------------------------------------------------------------
// OTP Challenge — Cancelled Domain Event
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
 * Raised when an OtpChallenge aggregate is cancelled.
 *
 * The event records the OTP Challenge cancellation using only
 * security-approved, non-secret event data.
 */
export class OtpChallengeCancelledEvent extends OtpChallengeDomainEvent {
  // ===========================================================================
  // Constructor
  // ===========================================================================

  public constructor(
    otpChallengeId: string,
    public readonly publicId: string,
    public readonly identityPublicId: string,
    public readonly type: string,
    public readonly status: string,
    cancelledAt: Date,
    correlationId?: string,
    causationId?: string,
    eventVersion = 1,
    eventSchemaVersion = '1.0.0',
    restoredMetadata?: EventMetadata,
  ) {
    super(
      otpChallengeId,
      'OtpChallenge',
      'OtpChallengeCancelled',
      correlationId,
      causationId,
      eventVersion,
      eventSchemaVersion,
      restoredMetadata,
    );

    this.cancelledAt = new Date(cancelledAt.getTime());

    Object.freeze(this);
  }

  // ===========================================================================
  // Properties
  // ===========================================================================

  public readonly cancelledAt: Date;

  // ===========================================================================
  // Rehydration
  // ===========================================================================

  /**
   * Reconstructs an OtpChallengeCancelledEvent from persisted event metadata
   * and payload.
   *
   * The original event metadata is preserved during reconstruction.
   */
  public static rehydrate(
    metadata: EventMetadata,
    payload: Record<string, unknown>,
  ): OtpChallengeCancelledEvent {
    if (!metadata || typeof metadata !== 'object') {
      throw new Error(
        'OtpChallengeCancelledEvent rehydration requires metadata.',
      );
    }

    if (metadata.aggregateType !== 'OtpChallenge') {
      throw new Error(
        'OtpChallengeCancelledEvent requires aggregate type OtpChallenge.',
      );
    }

    if (metadata.eventName !== 'OtpChallengeCancelled') {
      throw new Error(
        'OtpChallengeCancelledEvent received an invalid event name.',
      );
    }

    if (
      typeof metadata.aggregateId !== 'string' ||
      metadata.aggregateId.trim().length === 0
    ) {
      throw new Error(
        'OtpChallengeCancelledEvent requires a valid aggregate ID.',
      );
    }

    if (!Number.isInteger(metadata.eventVersion) || metadata.eventVersion < 1) {
      throw new Error(
        'OtpChallengeCancelledEvent requires a valid event version.',
      );
    }

    if (!payload || typeof payload !== 'object' || Array.isArray(payload)) {
      throw new Error('OtpChallengeCancelledEvent requires a valid payload.');
    }

    const publicId = payload.publicId;
    const identityPublicId = payload.identityPublicId;
    const type = payload.type;
    const status = payload.status;
    const cancelledAt = payload.cancelledAt;

    if (typeof publicId !== 'string' || publicId.trim().length === 0) {
      throw new Error('OtpChallengeCancelledEvent payload requires publicId.');
    }

    if (
      typeof identityPublicId !== 'string' ||
      identityPublicId.trim().length === 0
    ) {
      throw new Error(
        'OtpChallengeCancelledEvent payload requires identityPublicId.',
      );
    }

    if (typeof type !== 'string' || type.trim().length === 0) {
      throw new Error(
        'OtpChallengeCancelledEvent payload requires a valid type.',
      );
    }

    if (typeof status !== 'string' || status.trim().length === 0) {
      throw new Error(
        'OtpChallengeCancelledEvent payload requires a valid status.',
      );
    }

    const restoredCancelledAt =
      cancelledAt instanceof Date
        ? new Date(cancelledAt.getTime())
        : typeof cancelledAt === 'string' || typeof cancelledAt === 'number'
          ? new Date(cancelledAt)
          : null;

    if (!restoredCancelledAt || Number.isNaN(restoredCancelledAt.getTime())) {
      throw new Error(
        'OtpChallengeCancelledEvent payload requires a valid cancelledAt date.',
      );
    }

    return new OtpChallengeCancelledEvent(
      metadata.aggregateId,
      publicId,
      identityPublicId,
      type,
      status,
      restoredCancelledAt,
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
      cancelledAt: this.cancelledAt.toISOString(),
    };
  }
}
