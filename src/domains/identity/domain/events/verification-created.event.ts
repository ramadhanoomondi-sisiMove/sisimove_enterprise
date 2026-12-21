import type { EventMetadata } from '../../../../foundation/kernel/domain/domain-event';

// -----------------------------------------------------------------------------
// Identity
// -----------------------------------------------------------------------------

import { IdentityDomainEvent } from './identity-domain.event';

// -----------------------------------------------------------------------------
// Value Objects
// -----------------------------------------------------------------------------

import {
  IdentityPublicId,
  VerificationLevel,
  VerificationPublicId,
  VerificationStatus,
} from '../value-objects';

// -----------------------------------------------------------------------------
// Event
// -----------------------------------------------------------------------------

/**
 * Emitted when a Verification aggregate is created for an Identity.
 *
 * The Verification aggregate identity is stored in DomainEvent.metadata.
 *
 * The Verification public identity and owning Identity public identity are
 * included in the event payload because they are the externally meaningful
 * identifiers consumed across bounded contexts and application boundaries.
 *
 * A newly created Verification starts with its initial lifecycle status and
 * verification level.
 */
export class VerificationCreatedEvent extends IdentityDomainEvent {
  // ---------------------------------------------------------------------------
  // Constructor
  // ---------------------------------------------------------------------------

  public constructor(
    aggregateId: string,
    publicId: VerificationPublicId,
    identityPublicId: IdentityPublicId,
    status: VerificationStatus,
    level: VerificationLevel,
    correlationId: string,
    causationId?: string,
    eventVersion = 1,
    eventSchemaVersion = '1.0.0',
    restoredMetadata?: EventMetadata,
  ) {
    super(
      aggregateId,
      'Verification',
      'VerificationCreated',
      correlationId,
      causationId,
      eventVersion,
      eventSchemaVersion,
      restoredMetadata,
    );

    this.publicId = publicId;
    this.identityPublicId = identityPublicId;
    this.status = status;
    this.level = level;

    Object.freeze(this);
  }

  // ---------------------------------------------------------------------------
  // Properties
  // ---------------------------------------------------------------------------

  /**
   * Public identity of the created Verification.
   */
  public readonly publicId: VerificationPublicId;

  /**
   * Public identity of the Identity that owns the Verification.
   */
  public readonly identityPublicId: IdentityPublicId;

  /**
   * Initial lifecycle status of the Verification.
   */
  public readonly status: VerificationStatus;

  /**
   * Initial verification level of the Verification.
   */
  public readonly level: VerificationLevel;

  // ---------------------------------------------------------------------------
  // Rehydrate
  // ---------------------------------------------------------------------------

  /**
   * Reconstructs a persisted VerificationCreatedEvent.
   *
   * Validates the persisted payload and restores the original event metadata.
   */
  public static rehydrate(
    metadata: EventMetadata,
    payload: Record<string, unknown>,
  ): VerificationCreatedEvent {
    // -------------------------------------------------------------------------
    // Metadata Validation
    // -------------------------------------------------------------------------

    if (!metadata || typeof metadata !== 'object') {
      throw new Error(
        'VerificationCreatedEvent rehydration requires metadata.',
      );
    }

    if (
      metadata.eventName !== 'VerificationCreated' ||
      metadata.aggregateType !== 'Verification'
    ) {
      throw new Error(
        'Invalid metadata for VerificationCreatedEvent rehydration.',
      );
    }

    if (!Number.isInteger(metadata.eventVersion) || metadata.eventVersion < 1) {
      throw new Error(
        'VerificationCreatedEvent requires a valid event version.',
      );
    }

    if (
      typeof metadata.aggregateId !== 'string' ||
      metadata.aggregateId.trim().length === 0
    ) {
      throw new Error(
        'VerificationCreatedEvent requires a valid aggregate ID.',
      );
    }

    // -------------------------------------------------------------------------
    // Payload Validation
    // -------------------------------------------------------------------------

    if (!payload || typeof payload !== 'object' || Array.isArray(payload)) {
      throw new Error(
        'VerificationCreatedEvent requires a valid object payload.',
      );
    }

    if (
      typeof payload.publicId !== 'string' ||
      payload.publicId.trim().length === 0
    ) {
      throw new Error(
        'VerificationCreatedEvent requires a valid Verification public ID.',
      );
    }

    if (
      typeof payload.identityPublicId !== 'string' ||
      payload.identityPublicId.trim().length === 0
    ) {
      throw new Error(
        'VerificationCreatedEvent requires a valid Identity public ID.',
      );
    }

    if (
      typeof payload.status !== 'string' ||
      payload.status.trim().length === 0
    ) {
      throw new Error(
        'VerificationCreatedEvent requires a valid verification status.',
      );
    }

    if (
      typeof payload.level !== 'string' ||
      payload.level.trim().length === 0
    ) {
      throw new Error(
        'VerificationCreatedEvent requires a valid verification level.',
      );
    }

    // -------------------------------------------------------------------------
    // Public Identity Reconstruction
    // -------------------------------------------------------------------------

    const publicId = new VerificationPublicId(payload.publicId);

    const identityPublicId = new IdentityPublicId(payload.identityPublicId);

    // -------------------------------------------------------------------------
    // Value Object Reconstruction
    // -------------------------------------------------------------------------

    const status = VerificationStatus.create(payload.status);

    const level = VerificationLevel.create(payload.level);

    // -------------------------------------------------------------------------
    // Event Reconstruction
    // -------------------------------------------------------------------------

    return new VerificationCreatedEvent(
      metadata.aggregateId,
      publicId,
      identityPublicId,
      status,
      level,
      metadata.correlationId ?? metadata.aggregateId,
      metadata.causationId,
      metadata.eventVersion,
      metadata.eventSchemaVersion,
      metadata,
    );
  }

  // ---------------------------------------------------------------------------
  // Payload
  // ---------------------------------------------------------------------------

  protected override getPayload(): Record<string, unknown> {
    return {
      ...this.getBasePayload(),

      publicId: this.publicId.toString(),

      identityPublicId: this.identityPublicId.toString(),

      status: this.status.toString(),

      level: this.level.toString(),
    };
  }
}
