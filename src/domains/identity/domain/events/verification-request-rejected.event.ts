// -----------------------------------------------------------------------------
// Verification Request Rejected Domain Event
// -----------------------------------------------------------------------------
//
// Emitted when a Verification Request is rejected.
//
// Aggregate:
// - VerificationAggregate
//
// Child Entity:
// - VerificationRequestEntity
//
// Aggregate identity is stored in:
// - DomainEvent.metadata.aggregateId
// - DomainEvent.metadata.aggregateType
//
// This event represents the rejection of a specific verification request.
//
// It does NOT itself change the parent Identity status or perform any external
// notification.
//
// Those responsibilities belong to the appropriate application and
// integration boundaries.
//
// -----------------------------------------------------------------------------

// -----------------------------------------------------------------------------
// Foundation
// -----------------------------------------------------------------------------

import type { EventMetadata } from '../../../../foundation/kernel/domain/domain-event';

import { PublicEntityId } from '../../../../foundation/kernel/domain/public-entity-id';

// -----------------------------------------------------------------------------
// Identity
// -----------------------------------------------------------------------------

import { IdentityDomainEvent } from './identity-domain.event';

// -----------------------------------------------------------------------------
// Value Objects
// -----------------------------------------------------------------------------

import {
  VerificationRequestStatus,
  VerificationRequestType,
} from '../value-objects';

// -----------------------------------------------------------------------------
// Event
// -----------------------------------------------------------------------------

/**
 * Emitted when a Verification Request is rejected.
 *
 * The aggregate identity is stored in DomainEvent.metadata.aggregateId.
 *
 * The verification request public identity is included in the payload because
 * it is the externally meaningful identity of the rejected request.
 */
export class VerificationRequestRejectedEvent extends IdentityDomainEvent {
  // ---------------------------------------------------------------------------
  // Constructor
  // ---------------------------------------------------------------------------

  public constructor(
    aggregateId: string,
    publicId: PublicEntityId,
    verificationId: PublicEntityId,
    identityId: PublicEntityId,
    type: VerificationRequestType,
    status: VerificationRequestStatus,
    reviewedById: PublicEntityId | undefined,
    reviewedAt: Date,
    rejectionReason: string | undefined,
    correlationId: string,
    causationId?: string,
    eventVersion = 1,
    eventSchemaVersion = '1.0.0',
    restoredMetadata?: EventMetadata,
  ) {
    super(
      aggregateId,
      'Verification',
      'VerificationRequestRejected',
      correlationId,
      causationId,
      eventVersion,
      eventSchemaVersion,
      restoredMetadata,
    );

    this.publicId = publicId;
    this.verificationId = verificationId;
    this.identityId = identityId;
    this.type = type;
    this.status = status;
    this.reviewedById = reviewedById;
    this.reviewedAt = new Date(reviewedAt);
    this.rejectionReason = rejectionReason;

    Object.freeze(this);
  }

  // ---------------------------------------------------------------------------
  // Properties
  // ---------------------------------------------------------------------------

  public readonly publicId: PublicEntityId;

  public readonly verificationId: PublicEntityId;

  public readonly identityId: PublicEntityId;

  public readonly type: VerificationRequestType;

  public readonly status: VerificationRequestStatus;

  public readonly reviewedById: PublicEntityId | undefined;

  public readonly reviewedAt: Date;

  public readonly rejectionReason: string | undefined;

  // ---------------------------------------------------------------------------
  // Rehydration
  // ---------------------------------------------------------------------------

  /**
   * Reconstructs a VerificationRequestRejectedEvent from persisted metadata
   * and payload without generating a new event identity.
   */
  public static rehydrate(
    metadata: EventMetadata,
    payload: Record<string, unknown>,
  ): VerificationRequestRejectedEvent {
    // -------------------------------------------------------------------------
    // Metadata validation
    // -------------------------------------------------------------------------

    if (
      metadata === null ||
      typeof metadata !== 'object' ||
      Array.isArray(metadata)
    ) {
      throw new Error(
        'VerificationRequestRejectedEvent rehydration requires valid metadata',
      );
    }

    if (metadata.eventName !== 'VerificationRequestRejected') {
      throw new Error(
        'Invalid event name for VerificationRequestRejectedEvent rehydration',
      );
    }

    if (metadata.aggregateType !== 'Verification') {
      throw new Error(
        'Invalid aggregate type for VerificationRequestRejectedEvent rehydration',
      );
    }

    if (
      typeof metadata.aggregateId !== 'string' ||
      metadata.aggregateId.trim().length === 0
    ) {
      throw new Error(
        'VerificationRequestRejectedEvent metadata requires a valid aggregate ID',
      );
    }

    if (!Number.isInteger(metadata.eventVersion) || metadata.eventVersion < 1) {
      throw new Error(
        'VerificationRequestRejectedEvent metadata requires a valid event version',
      );
    }

    if (
      !(metadata.eventTimestamp instanceof Date) ||
      Number.isNaN(metadata.eventTimestamp.getTime())
    ) {
      throw new Error(
        'VerificationRequestRejectedEvent metadata requires a valid event timestamp',
      );
    }

    // -------------------------------------------------------------------------
    // Payload validation
    // -------------------------------------------------------------------------

    if (
      payload === null ||
      typeof payload !== 'object' ||
      Array.isArray(payload)
    ) {
      throw new Error(
        'VerificationRequestRejectedEvent rehydration requires a valid payload',
      );
    }

    const requiredString = (field: string, value: unknown): string => {
      if (typeof value !== 'string' || value.trim().length === 0) {
        throw new Error(
          `VerificationRequestRejectedEvent payload requires a valid ${field}`,
        );
      }

      return value;
    };

    const requiredDate = (field: string, value: unknown): Date => {
      const date =
        value instanceof Date
          ? new Date(value)
          : typeof value === 'string'
            ? new Date(value)
            : undefined;

      if (date === undefined || Number.isNaN(date.getTime())) {
        throw new Error(
          `VerificationRequestRejectedEvent payload requires a valid ${field}`,
        );
      }

      return date;
    };

    // -------------------------------------------------------------------------
    // Optional fields
    // -------------------------------------------------------------------------

    let reviewedById: PublicEntityId | undefined;

    if (payload.reviewedById !== undefined) {
      reviewedById = new PublicEntityId(
        requiredString('reviewedById', payload.reviewedById),
      );
    }

    let rejectionReason: string | undefined;

    if (payload.rejectionReason !== undefined) {
      if (typeof payload.rejectionReason !== 'string') {
        throw new Error(
          'VerificationRequestRejectedEvent payload requires rejectionReason to be a string when provided',
        );
      }

      rejectionReason = payload.rejectionReason;
    }

    // -------------------------------------------------------------------------
    // Reconstruct event
    // -------------------------------------------------------------------------

    return new VerificationRequestRejectedEvent(
      metadata.aggregateId,

      new PublicEntityId(requiredString('publicId', payload.publicId)),

      new PublicEntityId(
        requiredString('verificationId', payload.verificationId),
      ),

      new PublicEntityId(requiredString('identityId', payload.identityId)),

      VerificationRequestType.create(requiredString('type', payload.type)),

      VerificationRequestStatus.create(
        requiredString('status', payload.status),
      ),

      reviewedById,

      requiredDate('reviewedAt', payload.reviewedAt),

      rejectionReason,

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

      verificationId: this.verificationId.toString(),

      identityId: this.identityId.toString(),

      type: this.type.toString(),

      status: this.status.toString(),

      reviewedById:
        this.reviewedById !== undefined
          ? this.reviewedById.toString()
          : undefined,

      reviewedAt: this.reviewedAt,

      rejectionReason: this.rejectionReason,
    };
  }
}
