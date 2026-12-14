import type { EventMetadata } from '../../../../foundation/kernel/domain/domain-event';
import { DomainEvent } from '../../../../foundation/kernel/domain/domain-event';

import { PlatformOwnerPublicId } from '../value-objects/platform-owner-public-id.vo';
import { PlatformOwnerIdentityPublicId } from '../value-objects/platform-owner-identity-public-id.vo';
import { PlatformOwnershipActorPublicId } from '../value-objects/platform-ownership-actor-public-id.vo';

export class PlatformOwnerIdentityUpdatedEvent extends DomainEvent {
  constructor(
    aggregateId: string,
    publicId: PlatformOwnerPublicId,
    previousOwnerIdentityPublicId: PlatformOwnerIdentityPublicId,
    newOwnerIdentityPublicId: PlatformOwnerIdentityPublicId,
    updatedAt: Date,
    updatedByIdentityPublicId: PlatformOwnershipActorPublicId,
    reason: string,
    correlationId: string,
    causationId?: string,
    eventVersion = 1,
    eventSchemaVersion = '1.0.0',
    restoredMetadata?: EventMetadata,
  ) {
    super(
      aggregateId,
      'PlatformOwnership',
      'PlatformOwnerIdentityUpdated',
      correlationId,
      causationId,
      eventVersion,
      eventSchemaVersion,
      'SisiMove Enterprise',
      restoredMetadata,
    );

    this.publicId = publicId;
    this.previousOwnerIdentityPublicId = previousOwnerIdentityPublicId;
    this.newOwnerIdentityPublicId = newOwnerIdentityPublicId;
    this.updatedAt = new Date(updatedAt);
    this.updatedByIdentityPublicId = updatedByIdentityPublicId;
    this.reason = reason;
  }

  public readonly publicId: PlatformOwnerPublicId;
  public readonly previousOwnerIdentityPublicId: PlatformOwnerIdentityPublicId;
  public readonly newOwnerIdentityPublicId: PlatformOwnerIdentityPublicId;
  public readonly updatedAt: Date;
  public readonly updatedByIdentityPublicId: PlatformOwnershipActorPublicId;
  public readonly reason: string;

  // ===========================================================================
  // Rehydration
  // ===========================================================================

  public static rehydrate(
    metadata: EventMetadata,
    payload: Record<string, unknown>,
  ): PlatformOwnerIdentityUpdatedEvent {
    const publicId = this.getRequiredString(payload, 'publicId');

    const previousOwnerIdentityPublicId = this.getRequiredString(
      payload,
      'previousOwnerIdentityPublicId',
    );

    const newOwnerIdentityPublicId = this.getRequiredString(
      payload,
      'newOwnerIdentityPublicId',
    );

    const updatedByIdentityPublicId = this.getRequiredString(
      payload,
      'updatedByIdentityPublicId',
    );

    const reason = this.getRequiredString(payload, 'reason');

    const updatedAt = this.getRequiredDate(payload, 'updatedAt');

    return new PlatformOwnerIdentityUpdatedEvent(
      metadata.aggregateId,
      new PlatformOwnerPublicId(publicId),
      new PlatformOwnerIdentityPublicId(previousOwnerIdentityPublicId),
      new PlatformOwnerIdentityPublicId(newOwnerIdentityPublicId),
      updatedAt,
      new PlatformOwnershipActorPublicId(updatedByIdentityPublicId),
      reason,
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
      previousOwnerIdentityPublicId:
        this.previousOwnerIdentityPublicId.toString(),
      newOwnerIdentityPublicId: this.newOwnerIdentityPublicId.toString(),
      updatedAt: this.updatedAt.toISOString(),
      updatedByIdentityPublicId: this.updatedByIdentityPublicId.toString(),
      reason: this.reason,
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
        `Invalid PlatformOwnerIdentityUpdated event payload: ${field} must be a non-empty string.`,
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
        `Invalid PlatformOwnerIdentityUpdated event payload: ${field} must be a valid date.`,
      );
    }

    return date;
  }
}
