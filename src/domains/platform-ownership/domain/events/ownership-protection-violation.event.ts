import type { EventMetadata } from '../../../../foundation/kernel/domain/domain-event';
import { DomainEvent } from '../../../../foundation/kernel/domain/domain-event';

import { PlatformOwnerPublicId } from '../value-objects/platform-owner-public-id.vo';
import { PlatformOwnershipActorPublicId } from '../value-objects/platform-ownership-actor-public-id.vo';

export class OwnershipProtectionViolationEvent extends DomainEvent {
  constructor(
    aggregateId: string,
    publicId: PlatformOwnerPublicId,
    attemptedByIdentityPublicId: PlatformOwnershipActorPublicId | undefined,
    attemptedOperation: string,
    violationReason: string,
    occurredAt: Date,
    correlationId: string,
    causationId?: string,
    eventVersion = 1,
    eventSchemaVersion = '1.0.0',
    restoredMetadata?: EventMetadata,
  ) {
    super(
      aggregateId,
      'PlatformOwnership',
      'OwnershipProtectionViolation',
      correlationId,
      causationId,
      eventVersion,
      eventSchemaVersion,
      'SisiMove Enterprise',
      restoredMetadata,
    );

    this.publicId = publicId;
    this.attemptedByIdentityPublicId = attemptedByIdentityPublicId;
    this.attemptedOperation = attemptedOperation;
    this.violationReason = violationReason;
    this.occurredAt = new Date(occurredAt);
  }

  public readonly publicId: PlatformOwnerPublicId;

  public readonly attemptedByIdentityPublicId:
    PlatformOwnershipActorPublicId | undefined;

  public readonly attemptedOperation: string;

  public readonly violationReason: string;

  public readonly occurredAt: Date;

  // ===========================================================================
  // Rehydration
  // ===========================================================================

  public static rehydrate(
    metadata: EventMetadata,
    payload: Record<string, unknown>,
  ): OwnershipProtectionViolationEvent {
    const publicId = this.getRequiredString(payload, 'publicId');

    const attemptedOperation = this.getRequiredString(
      payload,
      'attemptedOperation',
    );

    const violationReason = this.getRequiredString(payload, 'violationReason');

    const occurredAt = this.getRequiredDate(payload, 'occurredAt');

    const attemptedByIdentityPublicId = payload.attemptedByIdentityPublicId;

    if (
      attemptedByIdentityPublicId !== undefined &&
      (typeof attemptedByIdentityPublicId !== 'string' ||
        attemptedByIdentityPublicId.trim().length === 0)
    ) {
      throw new Error(
        'Invalid OwnershipProtectionViolation event payload: attemptedByIdentityPublicId must be a non-empty string when provided.',
      );
    }

    return new OwnershipProtectionViolationEvent(
      metadata.aggregateId,
      new PlatformOwnerPublicId(publicId),
      attemptedByIdentityPublicId !== undefined
        ? new PlatformOwnershipActorPublicId(attemptedByIdentityPublicId)
        : undefined,
      attemptedOperation,
      violationReason,
      occurredAt,
      metadata.correlationId ?? '',
      metadata.causationId,
      metadata.eventVersion,
      metadata.eventSchemaVersion,
      metadata,
    );
  }

  // ===========================================================================
  // Serialization
  // ===========================================================================

  protected override getPayload(): Record<string, unknown> {
    return {
      publicId: this.publicId.toString(),
      attemptedByIdentityPublicId: this.attemptedByIdentityPublicId?.toString(),
      attemptedOperation: this.attemptedOperation,
      violationReason: this.violationReason,
      occurredAt: this.occurredAt.toISOString(),
    };
  }

  // ===========================================================================
  // Guards
  // ===========================================================================

  private static getRequiredString(
    payload: Record<string, unknown>,
    field: string,
  ): string {
    const value = payload[field];

    if (typeof value !== 'string' || value.trim().length === 0) {
      throw new Error(
        `Invalid OwnershipProtectionViolation event payload: ${field} must be a non-empty string.`,
      );
    }

    return value;
  }

  private static getRequiredDate(
    payload: Record<string, unknown>,
    field: string,
  ): Date {
    const value = payload[field];

    const date =
      value instanceof Date
        ? new Date(value)
        : typeof value === 'string'
          ? new Date(value)
          : undefined;

    if (date === undefined || Number.isNaN(date.getTime())) {
      throw new Error(
        `Invalid OwnershipProtectionViolation event payload: ${field} must be a valid date.`,
      );
    }

    return date;
  }
}
