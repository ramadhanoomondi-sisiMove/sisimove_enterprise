import type { EventMetadata } from '../../../../foundation/kernel/domain/domain-event';

// -----------------------------------------------------------------------------
// Foundation
// -----------------------------------------------------------------------------

import { PublicEntityId } from '../../../../foundation/kernel/domain/public-entity-id';

// -----------------------------------------------------------------------------
// Identity
// -----------------------------------------------------------------------------

import { IdentityDomainEvent } from './identity-domain.event';

// -----------------------------------------------------------------------------
// Value Objects
// -----------------------------------------------------------------------------

import type {
  VerificationPublicId,
  IdentityPublicId,
  VerificationRequestPublicId,
} from '../value-objects';
import {
  VerificationLevel,
  VerificationStatus,
  VerificationRequestType,
} from '../value-objects';

// -----------------------------------------------------------------------------
// Event
// -----------------------------------------------------------------------------

/**
 * Emitted when a Verification Request is approved.
 *
 * The Verification aggregate identity is stored in DomainEvent.metadata.
 *
 * The externally meaningful public identities of the Verification,
 * Verification Request, Identity, and reviewing Identity are included in
 * the event payload.
 */
export class VerificationApprovedEvent extends IdentityDomainEvent {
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
    approvedAt: Date,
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
      'VerificationApproved',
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
    this.approvedAt = new Date(approvedAt);
    this.reviewedByPublicId = reviewedByPublicId;

    Object.freeze(this);
  }

  // ---------------------------------------------------------------------------
  // Properties
  // ---------------------------------------------------------------------------

  /**
   * Public identity of the Verification.
   */
  public readonly publicId: VerificationPublicId | PublicEntityId;

  /**
   * Public identity of the Identity whose verification was approved.
   */
  public readonly identityPublicId: IdentityPublicId | PublicEntityId;

  /**
   * Public identity of the approved Verification Request.
   */
  public readonly requestPublicId: VerificationRequestPublicId | PublicEntityId;

  /**
   * Type of verification evidence that was approved.
   */
  public readonly requestType: VerificationRequestType;

  /**
   * Verification lifecycle status after approval.
   */
  public readonly status: VerificationStatus;

  /**
   * Verification level after the approval.
   */
  public readonly level: VerificationLevel;

  /**
   * Timestamp at which the verification request was approved.
   */
  public readonly approvedAt: Date;

  /**
   * Public identity of the reviewer who approved the request.
   *
   * Undefined when the approval was performed automatically by the system.
   */
  public readonly reviewedByPublicId:
    IdentityPublicId | PublicEntityId | undefined;

  // ---------------------------------------------------------------------------
  // Rehydrate
  // ---------------------------------------------------------------------------

  /**
   * Reconstructs a persisted VerificationApprovedEvent.
   *
   * Validates the persisted payload and restores the original event metadata.
   */
  public static rehydrate(
    metadata: EventMetadata,
    payload: Record<string, unknown>,
  ): VerificationApprovedEvent {
    // -------------------------------------------------------------------------
    // Metadata Validation
    // -------------------------------------------------------------------------

    if (!metadata || typeof metadata !== 'object') {
      throw new Error(
        'VerificationApprovedEvent rehydration requires metadata.',
      );
    }

    if (
      metadata.eventName !== 'VerificationApproved' ||
      metadata.aggregateType !== 'Verification'
    ) {
      throw new Error(
        'Invalid metadata for VerificationApprovedEvent rehydration.',
      );
    }

    if (!Number.isInteger(metadata.eventVersion) || metadata.eventVersion < 1) {
      throw new Error(
        'VerificationApprovedEvent requires a valid event version.',
      );
    }

    if (
      typeof metadata.aggregateId !== 'string' ||
      metadata.aggregateId.trim().length === 0
    ) {
      throw new Error(
        'VerificationApprovedEvent requires a valid aggregate ID.',
      );
    }

    // -------------------------------------------------------------------------
    // Payload Validation
    // -------------------------------------------------------------------------

    if (!payload || typeof payload !== 'object' || Array.isArray(payload)) {
      throw new Error(
        'VerificationApprovedEvent requires a valid object payload.',
      );
    }

    if (
      typeof payload.publicId !== 'string' ||
      payload.publicId.trim().length === 0
    ) {
      throw new Error(
        'VerificationApprovedEvent requires a valid Verification public ID.',
      );
    }

    if (
      typeof payload.identityPublicId !== 'string' ||
      payload.identityPublicId.trim().length === 0
    ) {
      throw new Error(
        'VerificationApprovedEvent requires a valid Identity public ID.',
      );
    }

    if (
      typeof payload.requestPublicId !== 'string' ||
      payload.requestPublicId.trim().length === 0
    ) {
      throw new Error(
        'VerificationApprovedEvent requires a valid Verification Request public ID.',
      );
    }

    if (
      typeof payload.requestType !== 'string' ||
      payload.requestType.trim().length === 0
    ) {
      throw new Error(
        'VerificationApprovedEvent requires a valid request type.',
      );
    }

    if (
      typeof payload.status !== 'string' ||
      payload.status.trim().length === 0
    ) {
      throw new Error(
        'VerificationApprovedEvent requires a valid verification status.',
      );
    }

    if (
      typeof payload.level !== 'string' ||
      payload.level.trim().length === 0
    ) {
      throw new Error(
        'VerificationApprovedEvent requires a valid verification level.',
      );
    }

    if (
      typeof payload.approvedAt !== 'string' &&
      !(payload.approvedAt instanceof Date)
    ) {
      throw new Error(
        'VerificationApprovedEvent requires a valid approval timestamp.',
      );
    }

    if (
      payload.reviewedByPublicId !== undefined &&
      (typeof payload.reviewedByPublicId !== 'string' ||
        payload.reviewedByPublicId.trim().length === 0)
    ) {
      throw new Error(
        'VerificationApprovedEvent contains an invalid reviewer public ID.',
      );
    }

    // -------------------------------------------------------------------------
    // Public Identity Reconstruction
    // -------------------------------------------------------------------------

    const publicId = new PublicEntityId(payload.publicId);

    const identityPublicId = new PublicEntityId(payload.identityPublicId);

    const requestPublicId = new PublicEntityId(payload.requestPublicId);

    const reviewedByPublicId =
      payload.reviewedByPublicId !== undefined
        ? new PublicEntityId(payload.reviewedByPublicId)
        : undefined;

    // -------------------------------------------------------------------------
    // Value Object Reconstruction
    // -------------------------------------------------------------------------

    const requestType = VerificationRequestType.create(payload.requestType);

    const status = VerificationStatus.create(payload.status);

    const level = VerificationLevel.create(payload.level);

    // -------------------------------------------------------------------------
    // Timestamp Reconstruction
    // -------------------------------------------------------------------------

    const approvedAt = new Date(payload.approvedAt);

    if (Number.isNaN(approvedAt.getTime())) {
      throw new Error(
        'VerificationApprovedEvent contains an invalid approval timestamp.',
      );
    }

    // -------------------------------------------------------------------------
    // Event Reconstruction
    // -------------------------------------------------------------------------

    return new VerificationApprovedEvent(
      metadata.aggregateId,
      publicId,
      identityPublicId,
      requestPublicId,
      requestType,
      status,
      level,
      approvedAt,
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

      approvedAt: this.approvedAt,

      reviewedByPublicId:
        this.reviewedByPublicId !== undefined
          ? this.reviewedByPublicId.toString()
          : undefined,
    };
  }
}
