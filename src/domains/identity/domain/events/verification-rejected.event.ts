// -----------------------------------------------------------------------------
// Verification Rejected Domain Event
// -----------------------------------------------------------------------------
//
// Emitted when a Verification Request is rejected.
//
// Aggregate:
// - VerificationAggregate
//
// Aggregate identity:
// - DomainEvent.metadata.aggregateId
// - DomainEvent.metadata.aggregateType
//
// This event does NOT:
// - Close or suspend the Identity;
// - Revoke previously granted Roles;
// - Delete the submitted Asset;
// - Perform another verification attempt.
//
// It records the rejection of verification evidence and the resulting
// verification state.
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

import type {
  IdentityPublicId,
  VerificationPublicId,
  VerificationRequestPublicId,
} from '../value-objects';
import {
  VerificationLevel,
  VerificationRequestType,
  VerificationStatus,
} from '../value-objects';

// -----------------------------------------------------------------------------
// Event
// -----------------------------------------------------------------------------

/**
 * Emitted when a Verification Request is rejected.
 *
 * The Verification aggregate identity is stored in DomainEvent.metadata.
 *
 * The externally meaningful public identities of the Verification,
 * Verification Request, Identity, and reviewing Identity are included in
 * the event payload.
 */
export class VerificationRejectedEvent extends IdentityDomainEvent {
  // ---------------------------------------------------------------------------
  // Constructor
  // ---------------------------------------------------------------------------

  public constructor(
    aggregateId: string,
    publicId: VerificationPublicId | PublicEntityId,
    identityPublicId: IdentityPublicId | PublicEntityId,
    requestPublicId: VerificationRequestPublicId | PublicEntityId,
    requestType: VerificationRequestType,
    status: VerificationStatus,
    level: VerificationLevel,
    rejectedAt: Date,
    rejectionReason: string,
    reviewedByPublicId: IdentityPublicId | PublicEntityId | undefined,
    correlationId: string,
    causationId?: string,
    eventVersion = 1,
    eventSchemaVersion = '1.0.0',
    restoredMetadata?: EventMetadata,
  ) {
    super(
      aggregateId,
      'Verification',
      'VerificationRejected',
      correlationId,
      causationId,
      eventVersion,
      eventSchemaVersion,
      restoredMetadata,
    );

    this.publicId = publicId;
    this.identityPublicId = identityPublicId;
    this.requestPublicId = requestPublicId;
    this.requestType = requestType;
    this.status = status;
    this.level = level;
    this.rejectedAt = new Date(rejectedAt);
    this.rejectionReason = rejectionReason;
    this.reviewedByPublicId = reviewedByPublicId;

    Object.freeze(this);
  }

  // ---------------------------------------------------------------------------
  // Properties
  // ---------------------------------------------------------------------------

  public readonly publicId: VerificationPublicId | PublicEntityId;

  public readonly identityPublicId: IdentityPublicId | PublicEntityId;

  public readonly requestPublicId: VerificationRequestPublicId | PublicEntityId;

  public readonly requestType: VerificationRequestType;

  public readonly status: VerificationStatus;

  public readonly level: VerificationLevel;

  public readonly rejectedAt: Date;

  public readonly rejectionReason: string;

  public readonly reviewedByPublicId:
    IdentityPublicId | PublicEntityId | undefined;

  // ---------------------------------------------------------------------------
  // Rehydration
  // ---------------------------------------------------------------------------

  /**
   * Reconstructs a VerificationRejectedEvent from persisted metadata
   * and payload without generating a new event identity.
   */
  public static rehydrate(
    metadata: EventMetadata,
    payload: Record<string, unknown>,
  ): VerificationRejectedEvent {
    // -------------------------------------------------------------------------
    // Metadata validation
    // -------------------------------------------------------------------------

    if (
      metadata === null ||
      typeof metadata !== 'object' ||
      Array.isArray(metadata)
    ) {
      throw new Error(
        'VerificationRejectedEvent rehydration requires valid metadata',
      );
    }

    if (metadata.eventName !== 'VerificationRejected') {
      throw new Error(
        'Invalid event name for VerificationRejectedEvent rehydration',
      );
    }

    if (metadata.aggregateType !== 'Verification') {
      throw new Error(
        'Invalid aggregate type for VerificationRejectedEvent rehydration',
      );
    }

    if (
      typeof metadata.aggregateId !== 'string' ||
      metadata.aggregateId.trim().length === 0
    ) {
      throw new Error(
        'VerificationRejectedEvent metadata requires a valid aggregate ID',
      );
    }

    if (!Number.isInteger(metadata.eventVersion) || metadata.eventVersion < 1) {
      throw new Error(
        'VerificationRejectedEvent metadata requires a valid event version',
      );
    }

    if (
      !(metadata.eventTimestamp instanceof Date) ||
      Number.isNaN(metadata.eventTimestamp.getTime())
    ) {
      throw new Error(
        'VerificationRejectedEvent metadata requires a valid event timestamp',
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
        'VerificationRejectedEvent rehydration requires a valid payload',
      );
    }

    const requiredString = (field: string, value: unknown): string => {
      if (typeof value !== 'string' || value.trim().length === 0) {
        throw new Error(
          `VerificationRejectedEvent payload requires a valid ${field}`,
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
          `VerificationRejectedEvent payload requires a valid ${field}`,
        );
      }

      return date;
    };

    // -------------------------------------------------------------------------
    // Optional reviewer identity
    // -------------------------------------------------------------------------

    let reviewedByPublicId: PublicEntityId | undefined;

    if (payload.reviewedByPublicId !== undefined) {
      reviewedByPublicId = new PublicEntityId(
        requiredString('reviewedByPublicId', payload.reviewedByPublicId),
      );
    }

    // -------------------------------------------------------------------------
    // Reconstruct event
    // -------------------------------------------------------------------------

    return new VerificationRejectedEvent(
      metadata.aggregateId,

      new PublicEntityId(requiredString('publicId', payload.publicId)),

      new PublicEntityId(
        requiredString('identityPublicId', payload.identityPublicId),
      ),

      new PublicEntityId(
        requiredString('requestPublicId', payload.requestPublicId),
      ),

      VerificationRequestType.create(
        requiredString('requestType', payload.requestType),
      ),

      VerificationStatus.create(requiredString('status', payload.status)),

      VerificationLevel.create(requiredString('level', payload.level)),

      requiredDate('rejectedAt', payload.rejectedAt),

      requiredString('rejectionReason', payload.rejectionReason),

      reviewedByPublicId,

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

      requestPublicId: this.requestPublicId.toString(),

      requestType: this.requestType.toString(),

      status: this.status.toString(),

      level: this.level.toString(),

      rejectedAt: this.rejectedAt,

      rejectionReason: this.rejectionReason,

      reviewedByPublicId:
        this.reviewedByPublicId !== undefined
          ? this.reviewedByPublicId.toString()
          : undefined,
    };
  }
}
