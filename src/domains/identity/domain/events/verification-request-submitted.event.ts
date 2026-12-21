// -----------------------------------------------------------------------------
// Verification Request Submitted Domain Event
// -----------------------------------------------------------------------------
//
// Emitted when a Verification Request is submitted for review.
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
// - Perform verification;
// - Modify the Identity status;
// - Guarantee that the submitted Asset is valid.
//
// It records the transition of a Verification Request into the review
// workflow.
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
  IdentityPublicId,
  VerificationPublicId,
  VerificationRequestPublicId,
  VerificationRequestStatus,
  VerificationRequestType,
} from '../value-objects';

// =============================================================================
// Event
// =============================================================================

/**
 * Emitted when a Verification Request is submitted for review.
 *
 * Aggregate identity is stored in:
 *
 * - DomainEvent.metadata.aggregateId;
 * - DomainEvent.metadata.aggregateType.
 *
 * The externally meaningful public identities of the Verification Request,
 * Verification, Identity and submitted Asset are included in the payload.
 *
 * This event is consumed by downstream application handlers, including the
 * Notification bounded context.
 */
export class VerificationRequestSubmittedEvent extends IdentityDomainEvent {
  // ===========================================================================
  // Constructor
  // ===========================================================================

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
      'VerificationRequestSubmitted',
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

  // ===========================================================================
  // Properties
  // ===========================================================================

  public readonly publicId: VerificationRequestPublicId | PublicEntityId;

  public readonly verificationPublicId: VerificationPublicId | PublicEntityId;

  public readonly identityPublicId: IdentityPublicId | PublicEntityId;

  /**
   * Opaque public reference to the submitted evidence Asset.
   */
  public readonly assetPublicId: PublicEntityId;

  public readonly type: VerificationRequestType;

  public readonly status: VerificationRequestStatus;

  public readonly submittedAt: Date;

  // ===========================================================================
  // Rehydration
  // ===========================================================================

  /**
   * Rehydrates a VerificationRequestSubmittedEvent from persisted metadata
   * and payload.
   *
   * Preserves the original event identity and metadata.
   */
  public static rehydrate(
    metadata: EventMetadata,
    payload: Record<string, unknown>,
  ): VerificationRequestSubmittedEvent {
    // -------------------------------------------------------------------------
    // 1. Validate Metadata
    // -------------------------------------------------------------------------

    if (
      metadata === null ||
      typeof metadata !== 'object' ||
      Array.isArray(metadata)
    ) {
      throw new Error(
        'VerificationRequestSubmitted event metadata is required.',
      );
    }

    if (metadata.eventName !== 'VerificationRequestSubmitted') {
      throw new Error(
        'Invalid event name for VerificationRequestSubmitted event.',
      );
    }

    if (metadata.aggregateType !== 'Verification') {
      throw new Error(
        'Invalid aggregate type for VerificationRequestSubmitted event.',
      );
    }

    if (
      typeof metadata.aggregateId !== 'string' ||
      metadata.aggregateId.trim().length === 0
    ) {
      throw new Error(
        'Invalid aggregate ID for VerificationRequestSubmitted event.',
      );
    }

    if (!Number.isInteger(metadata.eventVersion) || metadata.eventVersion < 1) {
      throw new Error(
        'Invalid event version for VerificationRequestSubmitted event.',
      );
    }

    if (
      !(metadata.eventTimestamp instanceof Date) ||
      Number.isNaN(metadata.eventTimestamp.getTime())
    ) {
      throw new Error(
        'Invalid event timestamp for VerificationRequestSubmitted event.',
      );
    }

    // -------------------------------------------------------------------------
    // 2. Validate Payload
    // -------------------------------------------------------------------------

    if (
      payload === null ||
      typeof payload !== 'object' ||
      Array.isArray(payload)
    ) {
      throw new Error(
        'VerificationRequestSubmitted event payload is required.',
      );
    }

    const requiredString = (field: string, value: unknown): string => {
      if (typeof value !== 'string' || value.trim().length === 0) {
        throw new Error(
          `Invalid ${field} in VerificationRequestSubmitted event payload.`,
        );
      }

      return value;
    };

    const publicId = requiredString('publicId', payload.publicId);

    const verificationPublicId = requiredString(
      'verificationPublicId',
      payload.verificationPublicId,
    );

    const identityPublicId = requiredString(
      'identityPublicId',
      payload.identityPublicId,
    );

    const assetPublicId = requiredString(
      'assetPublicId',
      payload.assetPublicId,
    );

    const type = requiredString('type', payload.type);

    const status = requiredString('status', payload.status);

    // -------------------------------------------------------------------------
    // 3. Validate Value Objects
    // -------------------------------------------------------------------------

    if (!VerificationRequestType.isValid(type.trim().toUpperCase())) {
      throw new Error('Invalid verification request type in event payload.');
    }

    if (!VerificationRequestStatus.isValid(status.trim().toUpperCase())) {
      throw new Error('Invalid verification request status in event payload.');
    }

    // -------------------------------------------------------------------------
    // 4. Validate Submission Timestamp
    // -------------------------------------------------------------------------

    const submittedAt =
      payload.submittedAt instanceof Date
        ? new Date(payload.submittedAt)
        : typeof payload.submittedAt === 'string'
          ? new Date(payload.submittedAt)
          : new Date(NaN);

    if (Number.isNaN(submittedAt.getTime())) {
      throw new Error(
        'Invalid submission timestamp in VerificationRequestSubmitted event payload.',
      );
    }

    // -------------------------------------------------------------------------
    // 5. Reconstruct Public Identities
    // -------------------------------------------------------------------------

    const restoredPublicId = new VerificationRequestPublicId(publicId);

    const restoredVerificationPublicId = new VerificationPublicId(
      verificationPublicId,
    );

    const restoredIdentityPublicId = new IdentityPublicId(identityPublicId);

    const restoredAssetPublicId = new PublicEntityId(assetPublicId);

    // -------------------------------------------------------------------------
    // 6. Restore Event
    // -------------------------------------------------------------------------

    return new VerificationRequestSubmittedEvent(
      metadata.aggregateId,

      restoredPublicId,

      restoredVerificationPublicId,

      restoredIdentityPublicId,

      restoredAssetPublicId,

      VerificationRequestType.create(type),

      VerificationRequestStatus.create(status),

      submittedAt,

      metadata.correlationId ?? metadata.aggregateId,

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
   * Returns the event-specific serialized payload.
   *
   * Aggregate identity remains in DomainEvent.metadata.
   */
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
