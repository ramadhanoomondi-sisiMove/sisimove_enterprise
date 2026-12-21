// -----------------------------------------------------------------------------
// Verification Request Approved Domain Event
// -----------------------------------------------------------------------------
//
// Emitted when a Verification Request is approved.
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
// This event represents the successful approval of a specific verification
// request. It does NOT itself perform identity activation, verification-level
// calculation, or any external asset processing.
//
// Those responsibilities belong to the appropriate application/domain
// boundaries.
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
 * Emitted when a Verification Request is approved.
 *
 * The aggregate identity is stored in DomainEvent.metadata.
 *
 * The verification request public identity is included in the payload because
 * it is the externally meaningful identity of the approved request.
 */
export class VerificationRequestApprovedEvent extends IdentityDomainEvent {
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
    correlationId: string,
    causationId?: string,
    eventVersion = 1,
    eventSchemaVersion = '1.0.0',
    restoredMetadata?: EventMetadata,
  ) {
    super(
      aggregateId,
      'Verification',
      'VerificationRequestApproved',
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

  // ---------------------------------------------------------------------------
  // Rehydration
  // ---------------------------------------------------------------------------

  /**
   * Reconstructs a VerificationRequestApprovedEvent from persisted
   * metadata and payload.
   *
   * The original metadata is restored to preserve the event identity.
   */
  public static rehydrate(
    metadata: EventMetadata,
    payload: Record<string, unknown>,
  ): VerificationRequestApprovedEvent {
    // -------------------------------------------------------------------------
    // Metadata validation
    // -------------------------------------------------------------------------

    if (
      metadata === null ||
      typeof metadata !== 'object' ||
      Array.isArray(metadata)
    ) {
      throw new Error(
        'VerificationRequestApprovedEvent rehydration requires valid metadata',
      );
    }

    if (metadata.eventName !== 'VerificationRequestApproved') {
      throw new Error(
        'Invalid event name for VerificationRequestApprovedEvent rehydration',
      );
    }

    if (metadata.aggregateType !== 'Verification') {
      throw new Error(
        'Invalid aggregate type for VerificationRequestApprovedEvent rehydration',
      );
    }

    if (
      typeof metadata.aggregateId !== 'string' ||
      metadata.aggregateId.trim().length === 0
    ) {
      throw new Error(
        'VerificationRequestApprovedEvent metadata requires a valid aggregate ID',
      );
    }

    if (!Number.isInteger(metadata.eventVersion) || metadata.eventVersion < 1) {
      throw new Error(
        'VerificationRequestApprovedEvent metadata requires a valid event version',
      );
    }

    if (
      !(metadata.eventTimestamp instanceof Date) ||
      Number.isNaN(metadata.eventTimestamp.getTime())
    ) {
      throw new Error(
        'VerificationRequestApprovedEvent metadata requires a valid event timestamp',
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
        'VerificationRequestApprovedEvent rehydration requires a valid payload',
      );
    }

    const requiredString = (field: string, value: unknown): string => {
      if (typeof value !== 'string' || value.trim().length === 0) {
        throw new Error(
          `VerificationRequestApprovedEvent payload requires a valid ${field}`,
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
          `VerificationRequestApprovedEvent payload requires a valid ${field}`,
        );
      }

      return date;
    };

    // -------------------------------------------------------------------------
    // Optional reviewer identity
    // -------------------------------------------------------------------------

    let reviewedById: PublicEntityId | undefined;

    if (payload.reviewedById !== undefined) {
      reviewedById = new PublicEntityId(
        requiredString('reviewedById', payload.reviewedById),
      );
    }

    // -------------------------------------------------------------------------
    // Reconstruct event
    // -------------------------------------------------------------------------

    return new VerificationRequestApprovedEvent(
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
    };
  }
}
