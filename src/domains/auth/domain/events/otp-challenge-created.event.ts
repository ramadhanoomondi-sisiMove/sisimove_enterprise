// -----------------------------------------------------------------------------
// OTP Challenge — Created Domain Event
// -----------------------------------------------------------------------------

// -----------------------------------------------------------------------------
// Foundation
// -----------------------------------------------------------------------------

import type { EventMetadata } from '../../../../foundation/kernel/domain/domain-event';

// -----------------------------------------------------------------------------
// OTP Challenge
// -----------------------------------------------------------------------------

import { OtpChallengeDomainEvent } from './otp-challenge-domain.event';

// =============================================================================
// Event
// =============================================================================

/**
 * Raised when an OtpChallenge aggregate is created.
 *
 * The event contains only security-approved, non-secret information.
 *
 * The challenged destination is deliberately excluded even though it exists
 * as an OtpChallengeDestination value object inside the aggregate.
 */
export class OtpChallengeCreatedEvent extends OtpChallengeDomainEvent {
  // ===========================================================================
  // Constructor
  // ===========================================================================

  public constructor(
    otpChallengeId: string,
    public readonly publicId: string,
    public readonly identityPublicId: string,
    public readonly purpose: string,
    public readonly status: string,
    requestedAt: Date,
    expiresAt: Date,
    createdAt: Date,
    correlationId?: string,
    causationId?: string,
    eventVersion = 1,
    eventSchemaVersion = '1.0.0',
    restoredMetadata?: EventMetadata,
  ) {
    super(
      otpChallengeId,
      'OtpChallenge',
      'OtpChallengeCreated',
      correlationId,
      causationId,
      eventVersion,
      eventSchemaVersion,
      restoredMetadata,
    );

    this.requestedAt = OtpChallengeCreatedEvent.cloneDate(requestedAt);
    this.expiresAt = OtpChallengeCreatedEvent.cloneDate(expiresAt);
    this.createdAt = OtpChallengeCreatedEvent.cloneDate(createdAt);

    Object.freeze(this);
  }

  // ===========================================================================
  // Properties
  // ===========================================================================

  public readonly requestedAt: Date;

  public readonly expiresAt: Date;

  public readonly createdAt: Date;

  // ===========================================================================
  // Rehydration
  // ===========================================================================

  /**
   * Reconstructs an OtpChallengeCreatedEvent from persisted event metadata
   * and payload.
   *
   * The original event metadata is preserved during reconstruction.
   */
  public static rehydrate(
    metadata: EventMetadata,
    payload: Record<string, unknown>,
  ): OtpChallengeCreatedEvent {
    if (!metadata || typeof metadata !== 'object') {
      throw new Error(
        'OtpChallengeCreatedEvent rehydration requires metadata.',
      );
    }

    if (metadata.aggregateType !== 'OtpChallenge') {
      throw new Error(
        'OtpChallengeCreatedEvent requires aggregate type OtpChallenge.',
      );
    }

    if (metadata.eventName !== 'OtpChallengeCreated') {
      throw new Error(
        'OtpChallengeCreatedEvent received an invalid event name.',
      );
    }

    if (
      typeof metadata.aggregateId !== 'string' ||
      metadata.aggregateId.trim().length === 0
    ) {
      throw new Error(
        'OtpChallengeCreatedEvent requires a valid aggregate ID.',
      );
    }

    if (!Number.isInteger(metadata.eventVersion) || metadata.eventVersion < 1) {
      throw new Error(
        'OtpChallengeCreatedEvent requires a valid event version.',
      );
    }

    if (!payload || typeof payload !== 'object' || Array.isArray(payload)) {
      throw new Error('OtpChallengeCreatedEvent requires a valid payload.');
    }

    const publicId = payload.publicId;
    const identityPublicId = payload.identityPublicId;
    const purpose = payload.purpose;
    const status = payload.status;

    if (typeof publicId !== 'string' || publicId.trim().length === 0) {
      throw new Error('OtpChallengeCreatedEvent payload requires publicId.');
    }

    if (
      typeof identityPublicId !== 'string' ||
      identityPublicId.trim().length === 0
    ) {
      throw new Error(
        'OtpChallengeCreatedEvent payload requires identityPublicId.',
      );
    }

    if (typeof purpose !== 'string' || purpose.trim().length === 0) {
      throw new Error(
        'OtpChallengeCreatedEvent payload requires a valid purpose.',
      );
    }

    if (typeof status !== 'string' || status.trim().length === 0) {
      throw new Error(
        'OtpChallengeCreatedEvent payload requires a valid status.',
      );
    }

    const requestedAt = this.restoreDate(payload.requestedAt, 'requestedAt');
    const expiresAt = this.restoreDate(payload.expiresAt, 'expiresAt');
    const createdAt = this.restoreDate(payload.createdAt, 'createdAt');

    return new OtpChallengeCreatedEvent(
      metadata.aggregateId,
      publicId,
      identityPublicId,
      purpose,
      status,
      requestedAt,
      expiresAt,
      createdAt,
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
   * The aggregate internal identity remains in DomainEvent.metadata and is
   * therefore not duplicated in the event payload.
   *
   * OtpChallengeDestination is intentionally excluded because its value may
   * contain personally identifiable destination data such as an email address
   * or phone number.
   */
  protected override getPayload(): Record<string, unknown> {
    return {
      ...this.getBasePayload(),
      publicId: this.publicId,
      identityPublicId: this.identityPublicId,
      purpose: this.purpose,
      status: this.status,
      requestedAt: this.requestedAt.toISOString(),
      expiresAt: this.expiresAt.toISOString(),
      createdAt: this.createdAt.toISOString(),
    };
  }

  // ===========================================================================
  // Date Safety
  // ===========================================================================

  /**
   * Creates a defensive copy of a Date.
   */
  private static cloneDate(value: Date): Date {
    return new Date(value.getTime());
  }

  /**
   * Restores and validates a date from persisted event payload data.
   */
  private static restoreDate(value: unknown, propertyName: string): Date {
    const restored =
      value instanceof Date
        ? this.cloneDate(value)
        : typeof value === 'string' || typeof value === 'number'
          ? new Date(value)
          : null;

    if (!restored || Number.isNaN(restored.getTime())) {
      throw new Error(
        `OtpChallengeCreatedEvent payload requires a valid ${propertyName} date.`,
      );
    }

    return restored;
  }
}
