// -----------------------------------------------------------------------------
// Verification Request Created Domain Event
// -----------------------------------------------------------------------------
//
// Emitted when a Verification Request is created.
//
// Aggregate:
// - VerificationAggregate
//
// Child Entity:
// - VerificationRequestEntity
//
// Aggregate identity:
// - DomainEvent.metadata.aggregateId
// - DomainEvent.metadata.aggregateType
//
// This event does NOT:
// - Approve the Verification Request;
// - Reject the Verification Request;
// - Verify the submitted Asset;
// - Change the Identity status.
//
// It records the creation of a verification request and the evidence
// submitted for the requested verification type.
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
  VerificationRequestStatus,
  VerificationRequestType,
} from '../value-objects';

// -----------------------------------------------------------------------------
// Event
// -----------------------------------------------------------------------------

/**
 * Emitted when a Verification Request is created.
 *
 * The Verification aggregate identity is stored in:
 *
 * - DomainEvent.metadata.aggregateId;
 * - DomainEvent.metadata.aggregateType.
 *
 * The externally meaningful public identities of the Verification,
 * Verification Request, Identity, and Asset are included in the event
 * payload.
 */
export class VerificationRequestCreatedEvent extends IdentityDomainEvent {
  // ---------------------------------------------------------------------------
  // Constructor
  // ---------------------------------------------------------------------------

  public constructor(
    aggregateId: string,
    publicId: VerificationRequestPublicId | PublicEntityId,
    verificationPublicId: VerificationPublicId | PublicEntityId,
    identityPublicId: IdentityPublicId | PublicEntityId,
    assetPublicId: PublicEntityId,
    type: VerificationRequestType,
    status: VerificationRequestStatus,
    submittedAt: Date,
    correlationId: string,
    causationId?: string,
    eventVersion = 1,
    eventSchemaVersion = '1.0.0',
    restoredMetadata?: EventMetadata,
  ) {
    super(
      aggregateId,
      'Verification',
      'VerificationRequestCreated',
      correlationId,
      causationId,
      eventVersion,
      eventSchemaVersion,
      restoredMetadata,
    );

    this.publicId = publicId;
    this.verificationPublicId = verificationPublicId;
    this.identityPublicId = identityPublicId;
    this.assetPublicId = assetPublicId;
    this.type = type;
    this.status = status;
    this.submittedAt = new Date(submittedAt);

    Object.freeze(this);
  }

  // ---------------------------------------------------------------------------
  // Properties
  // ---------------------------------------------------------------------------

  public readonly publicId: VerificationRequestPublicId | PublicEntityId;

  public readonly verificationPublicId: VerificationPublicId | PublicEntityId;

  public readonly identityPublicId: IdentityPublicId | PublicEntityId;

  public readonly assetPublicId: PublicEntityId;

  public readonly type: VerificationRequestType;

  public readonly status: VerificationRequestStatus;

  public readonly submittedAt: Date;

  // ---------------------------------------------------------------------------
  // Rehydration
  // ---------------------------------------------------------------------------

  /**
   * Reconstructs a VerificationRequestCreatedEvent from persisted metadata
   * and payload without generating a new event identity.
   */
  public static rehydrate(
    metadata: EventMetadata,
    payload: Record<string, unknown>,
  ): VerificationRequestCreatedEvent {
    // -------------------------------------------------------------------------
    // Metadata validation
    // -------------------------------------------------------------------------

    if (
      metadata === null ||
      typeof metadata !== 'object' ||
      Array.isArray(metadata)
    ) {
      throw new Error(
        'VerificationRequestCreatedEvent rehydration requires valid metadata',
      );
    }

    if (metadata.eventName !== 'VerificationRequestCreated') {
      throw new Error(
        'Invalid event name for VerificationRequestCreatedEvent rehydration',
      );
    }

    if (metadata.aggregateType !== 'Verification') {
      throw new Error(
        'Invalid aggregate type for VerificationRequestCreatedEvent rehydration',
      );
    }

    if (
      typeof metadata.aggregateId !== 'string' ||
      metadata.aggregateId.trim().length === 0
    ) {
      throw new Error(
        'VerificationRequestCreatedEvent metadata requires a valid aggregate ID',
      );
    }

    if (!Number.isInteger(metadata.eventVersion) || metadata.eventVersion < 1) {
      throw new Error(
        'VerificationRequestCreatedEvent metadata requires a valid event version',
      );
    }

    if (
      !(metadata.eventTimestamp instanceof Date) ||
      Number.isNaN(metadata.eventTimestamp.getTime())
    ) {
      throw new Error(
        'VerificationRequestCreatedEvent metadata requires a valid event timestamp',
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
        'VerificationRequestCreatedEvent rehydration requires a valid payload',
      );
    }

    const requiredString = (field: string, value: unknown): string => {
      if (typeof value !== 'string' || value.trim().length === 0) {
        throw new Error(
          `VerificationRequestCreatedEvent payload requires a valid ${field}`,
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
          `VerificationRequestCreatedEvent payload requires a valid ${field}`,
        );
      }

      return date;
    };

    // -------------------------------------------------------------------------
    // Reconstruct event
    // -------------------------------------------------------------------------

    return new VerificationRequestCreatedEvent(
      metadata.aggregateId,

      new PublicEntityId(requiredString('publicId', payload.publicId)),

      new PublicEntityId(
        requiredString('verificationPublicId', payload.verificationPublicId),
      ),

      new PublicEntityId(
        requiredString('identityPublicId', payload.identityPublicId),
      ),

      new PublicEntityId(
        requiredString('assetPublicId', payload.assetPublicId),
      ),

      VerificationRequestType.create(requiredString('type', payload.type)),

      VerificationRequestStatus.create(
        requiredString('status', payload.status),
      ),

      requiredDate('submittedAt', payload.submittedAt),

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

      verificationPublicId: this.verificationPublicId.toString(),

      identityPublicId: this.identityPublicId.toString(),

      assetPublicId: this.assetPublicId.toString(),

      type: this.type.toString(),

      status: this.status.toString(),

      submittedAt: this.submittedAt,
    };
  }
}
