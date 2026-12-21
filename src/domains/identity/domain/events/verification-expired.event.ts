// -----------------------------------------------------------------------------
// Verification Expired Domain Event
// -----------------------------------------------------------------------------
//
// Emitted when an existing Verification expires.
//
// Aggregate:
// - VerificationAggregate
//
// Aggregate identity:
// - DomainEvent.metadata.aggregateId
// - DomainEvent.metadata.aggregateType
//
// This event does NOT:
// - Delete the Verification;
// - Close or suspend the Identity;
// - Revoke Roles;
// - Delete verification evidence;
// - Perform a new verification request.
//
// It records that the Verification has reached its expiration boundary and
// is no longer considered valid.
//
// -----------------------------------------------------------------------------

// -----------------------------------------------------------------------------
// Foundation
// -----------------------------------------------------------------------------

import { type EventMetadata } from '../../../../foundation/kernel/domain/domain-event';

import { PublicEntityId } from '../../../../foundation/kernel/domain/public-entity-id';

// -----------------------------------------------------------------------------
// Identity
// -----------------------------------------------------------------------------

import { IdentityDomainEvent } from './identity-domain.event';

// -----------------------------------------------------------------------------
// Value Objects
// -----------------------------------------------------------------------------

import type { IdentityPublicId, VerificationPublicId } from '../value-objects';
import { VerificationLevel, VerificationStatus } from '../value-objects';

// -----------------------------------------------------------------------------
// Event
// -----------------------------------------------------------------------------

/**
 * Emitted when a Verification expires.
 *
 * The Verification aggregate identity is stored in DomainEvent.metadata.
 *
 * The externally meaningful public identities of the Verification and
 * associated Identity are included in the event payload.
 */
export class VerificationExpiredEvent extends IdentityDomainEvent {
  // ---------------------------------------------------------------------------
  // Constructor
  // ---------------------------------------------------------------------------

  public constructor(
    aggregateId: string,
    publicId: VerificationPublicId | PublicEntityId,
    identityPublicId: IdentityPublicId | PublicEntityId,
    status: VerificationStatus,
    level: VerificationLevel,
    expiredAt: Date,
    expiresAt: Date,
    correlationId: string,
    causationId?: string,
    eventVersion = 1,
    eventSchemaVersion = '1.0.0',
    restoredMetadata?: EventMetadata,
  ) {
    super(
      aggregateId,
      'Verification',
      'VerificationExpired',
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
    this.expiredAt = new Date(expiredAt);
    this.expiresAt = new Date(expiresAt);

    Object.freeze(this);
  }

  // ---------------------------------------------------------------------------
  // Properties
  // ---------------------------------------------------------------------------

  public readonly publicId: VerificationPublicId | PublicEntityId;

  public readonly identityPublicId: IdentityPublicId | PublicEntityId;

  public readonly status: VerificationStatus;

  public readonly level: VerificationLevel;

  public readonly expiredAt: Date;

  public readonly expiresAt: Date;

  // ---------------------------------------------------------------------------
  // Rehydration
  // ---------------------------------------------------------------------------

  /**
   * Reconstructs a VerificationExpiredEvent from persisted event metadata
   * and payload.
   *
   * Original metadata is restored rather than generating a new event identity.
   */
  public static rehydrate(
    metadata: EventMetadata,
    payload: Record<string, unknown>,
  ): VerificationExpiredEvent {
    // -------------------------------------------------------------------------
    // Metadata validation
    // -------------------------------------------------------------------------

    if (
      metadata === null ||
      typeof metadata !== 'object' ||
      Array.isArray(metadata)
    ) {
      throw new Error(
        'VerificationExpiredEvent rehydration requires valid event metadata',
      );
    }

    if (
      typeof metadata.eventName !== 'string' ||
      metadata.eventName !== 'VerificationExpired'
    ) {
      throw new Error(
        'Invalid event name for VerificationExpiredEvent rehydration',
      );
    }

    if (metadata.aggregateType !== 'Verification') {
      throw new Error(
        'Invalid aggregate type for VerificationExpiredEvent rehydration',
      );
    }

    if (
      typeof metadata.aggregateId !== 'string' ||
      metadata.aggregateId.trim().length === 0
    ) {
      throw new Error(
        'VerificationExpiredEvent metadata requires a valid aggregate ID',
      );
    }

    if (!Number.isInteger(metadata.eventVersion) || metadata.eventVersion < 1) {
      throw new Error(
        'VerificationExpiredEvent metadata requires a valid event version',
      );
    }

    if (
      !(metadata.eventTimestamp instanceof Date) ||
      Number.isNaN(metadata.eventTimestamp.getTime())
    ) {
      throw new Error(
        'VerificationExpiredEvent metadata requires a valid event timestamp',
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
        'VerificationExpiredEvent rehydration requires a valid payload',
      );
    }

    const requiredString = (field: string, value: unknown): string => {
      if (typeof value !== 'string' || value.trim().length === 0) {
        throw new Error(
          `VerificationExpiredEvent payload requires a valid ${field}`,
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
          `VerificationExpiredEvent payload requires a valid ${field}`,
        );
      }

      return date;
    };

    // -------------------------------------------------------------------------
    // Reconstruct event
    // -------------------------------------------------------------------------

    const publicId = new PublicEntityId(
      requiredString('publicId', payload.publicId),
    );

    const identityPublicId = new PublicEntityId(
      requiredString('identityPublicId', payload.identityPublicId),
    );

    const status = VerificationStatus.create(
      requiredString('status', payload.status),
    );

    const level = VerificationLevel.create(
      requiredString('level', payload.level),
    );

    const expiredAt = requiredDate('expiredAt', payload.expiredAt);

    const expiresAt = requiredDate('expiresAt', payload.expiresAt);

    return new VerificationExpiredEvent(
      metadata.aggregateId,
      publicId,
      identityPublicId,
      status,
      level,
      expiredAt,
      expiresAt,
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

      expiredAt: this.expiredAt,

      expiresAt: this.expiresAt,
    };
  }
}
