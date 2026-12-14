import type { EventMetadata } from '../../../../foundation/kernel/domain/domain-event';
import { DomainEvent } from '../../../../foundation/kernel/domain/domain-event';

import { PlatformOwnerPublicId } from '../value-objects/platform-owner-public-id.vo';
import { PlatformOwnerIdentityPublicId } from '../value-objects/platform-owner-identity-public-id.vo';
import { PlatformOwnershipActorPublicId } from '../value-objects/platform-ownership-actor-public-id.vo';

export class OwnershipRecoveryInitiatedEvent extends DomainEvent {
  constructor(
    aggregateId: string,
    publicId: PlatformOwnerPublicId,
    ownerIdentityPublicId: PlatformOwnerIdentityPublicId,
    initiatedByIdentityPublicId: PlatformOwnershipActorPublicId,
    reason: string,
    initiatedAt: Date,
    correlationId: string,
    causationId?: string,
    eventVersion = 1,
    eventSchemaVersion = '1.0.0',
    restoredMetadata?: EventMetadata,
  ) {
    super(
      aggregateId,
      'PlatformOwnership',
      'OwnershipRecoveryInitiated',
      correlationId,
      causationId,
      eventVersion,
      eventSchemaVersion,
      'SisiMove Enterprise',
      restoredMetadata,
    );

    this.publicId = publicId;
    this.ownerIdentityPublicId = ownerIdentityPublicId;
    this.initiatedByIdentityPublicId = initiatedByIdentityPublicId;
    this.reason = reason;
    this.initiatedAt = new Date(initiatedAt);
  }

  public readonly publicId: PlatformOwnerPublicId;
  public readonly ownerIdentityPublicId: PlatformOwnerIdentityPublicId;
  public readonly initiatedByIdentityPublicId: PlatformOwnershipActorPublicId;
  public readonly reason: string;
  public readonly initiatedAt: Date;

  // ===========================================================================
  // Rehydration
  // ===========================================================================

  public static rehydrate(
    metadata: EventMetadata,
    payload: Record<string, unknown>,
  ): OwnershipRecoveryInitiatedEvent {
    const publicId = this.getRequiredString(payload, 'publicId');

    const ownerIdentityPublicId = this.getRequiredString(
      payload,
      'ownerIdentityPublicId',
    );

    const initiatedByIdentityPublicId = this.getRequiredString(
      payload,
      'initiatedByIdentityPublicId',
    );

    const reason = this.getRequiredString(payload, 'reason');

    const initiatedAt = this.getRequiredDate(payload, 'initiatedAt');

    return new OwnershipRecoveryInitiatedEvent(
      metadata.aggregateId,
      new PlatformOwnerPublicId(publicId),
      new PlatformOwnerIdentityPublicId(ownerIdentityPublicId),
      new PlatformOwnershipActorPublicId(initiatedByIdentityPublicId),
      reason,
      initiatedAt,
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
      ownerIdentityPublicId: this.ownerIdentityPublicId.toString(),
      initiatedByIdentityPublicId: this.initiatedByIdentityPublicId.toString(),
      reason: this.reason,
      initiatedAt: this.initiatedAt.toISOString(),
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
        `Invalid OwnershipRecoveryInitiated event payload: ${field} must be a non-empty string.`,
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
        `Invalid OwnershipRecoveryInitiated event payload: ${field} must be a valid date.`,
      );
    }

    return date;
  }
}
