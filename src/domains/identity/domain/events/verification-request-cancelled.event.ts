// -----------------------------------------------------------------------------
// Verification Request Cancelled Domain Event
// -----------------------------------------------------------------------------
//
// Emitted when a Verification Request is cancelled.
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
// This event represents the cancellation of a specific Verification Request.
//
// It does NOT itself modify the parent Identity status, delete submitted
// assets, or perform external notifications.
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
 * Emitted when a Verification Request is cancelled.
 *
 * The aggregate identity is stored in DomainEvent.metadata.
 *
 * The verification request public identity is included in the payload because
 * it is the externally meaningful identity of the cancelled request.
 */
export class VerificationRequestCancelledEvent extends IdentityDomainEvent {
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
    cancelledAt: Date,
    correlationId: string,
    causationId?: string,
    eventVersion = 1,
    eventSchemaVersion = '1.0.0',
    restoredMetadata?: EventMetadata,
  ) {
    super(
      aggregateId,
      'Verification',
      'VerificationRequestCancelled',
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
    this.cancelledAt = new Date(cancelledAt);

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

  public readonly cancelledAt: Date;

  // ---------------------------------------------------------------------------
  // Rehydration
  // ---------------------------------------------------------------------------

  /**
   * Reconstructs a VerificationRequestCancelledEvent from persisted
   * metadata and payload.
   *
   * Original metadata is restored to preserve the event identity.
   */
  public static rehydrate(
    metadata: EventMetadata,
    payload: Record<string, unknown>,
  ): VerificationRequestCancelledEvent {
    // -------------------------------------------------------------------------
    // Metadata validation
    // -------------------------------------------------------------------------

    if (
      metadata === null ||
      typeof metadata !== 'object' ||
      Array.isArray(metadata)
    ) {
      throw new Error(
        'VerificationRequestCancelledEvent rehydration requires valid metadata',
      );
    }

    if (metadata.eventName !== 'VerificationRequestCancelled') {
      throw new Error(
        'Invalid event name for VerificationRequestCancelledEvent rehydration',
      );
    }

    if (metadata.aggregateType !== 'Verification') {
      throw new Error(
        'Invalid aggregate type for VerificationRequestCancelledEvent rehydration',
      );
    }

    if (
      typeof metadata.aggregateId !== 'string' ||
      metadata.aggregateId.trim().length === 0
    ) {
      throw new Error(
        'VerificationRequestCancelledEvent metadata requires a valid aggregate ID',
      );
    }

    if (!Number.isInteger(metadata.eventVersion) || metadata.eventVersion < 1) {
      throw new Error(
        'VerificationRequestCancelledEvent metadata requires a valid event version',
      );
    }

    if (
      !(metadata.eventTimestamp instanceof Date) ||
      Number.isNaN(metadata.eventTimestamp.getTime())
    ) {
      throw new Error(
        'VerificationRequestCancelledEvent metadata requires a valid event timestamp',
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
        'VerificationRequestCancelledEvent rehydration requires a valid payload',
      );
    }

    const requiredString = (field: string, value: unknown): string => {
      if (typeof value !== 'string' || value.trim().length === 0) {
        throw new Error(
          `VerificationRequestCancelledEvent payload requires a valid ${field}`,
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
          `VerificationRequestCancelledEvent payload requires a valid ${field}`,
        );
      }

      return date;
    };

    // -------------------------------------------------------------------------
    // Reconstruct event
    // -------------------------------------------------------------------------

    return new VerificationRequestCancelledEvent(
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

      requiredDate('cancelledAt', payload.cancelledAt),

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

      cancelledAt: this.cancelledAt,
    };
  }
}
