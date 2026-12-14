import type { EventMetadata } from '../../../../foundation/kernel/domain/domain-event';
import { DomainEvent } from '../../../../foundation/kernel/domain/domain-event';

import { PlatformOwnerPublicId } from '../value-objects/platform-owner-public-id.vo';
import { PlatformOwnershipChangeRequestPublicId } from '../value-objects/platform-ownership-change-request-public-id.vo';
import { PlatformOwnerIdentityPublicId } from '../value-objects/platform-owner-identity-public-id.vo';
import { PlatformOwnershipActorPublicId } from '../value-objects/platform-ownership-actor-public-id.vo';

export class OwnershipTransferCompletedEvent extends DomainEvent {
  constructor(
    aggregateId: string,
    publicId: PlatformOwnerPublicId,
    changeRequestPublicId: PlatformOwnershipChangeRequestPublicId,
    previousOwnerIdentityPublicId: PlatformOwnerIdentityPublicId,
    newOwnerIdentityPublicId: PlatformOwnerIdentityPublicId,
    completedByIdentityPublicId: PlatformOwnershipActorPublicId,
    completedAt: Date,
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
      'OwnershipTransferCompleted',
      correlationId,
      causationId,
      eventVersion,
      eventSchemaVersion,
      'SisiMove Enterprise',
      restoredMetadata,
    );

    this.publicId = publicId;
    this.changeRequestPublicId = changeRequestPublicId;
    this.previousOwnerIdentityPublicId = previousOwnerIdentityPublicId;
    this.newOwnerIdentityPublicId = newOwnerIdentityPublicId;
    this.completedByIdentityPublicId = completedByIdentityPublicId;
    this.completedAt = new Date(completedAt);
    this.reason = reason;
  }

  public readonly publicId: PlatformOwnerPublicId;
  public readonly changeRequestPublicId: PlatformOwnershipChangeRequestPublicId;
  public readonly previousOwnerIdentityPublicId: PlatformOwnerIdentityPublicId;
  public readonly newOwnerIdentityPublicId: PlatformOwnerIdentityPublicId;
  public readonly completedByIdentityPublicId: PlatformOwnershipActorPublicId;
  public readonly completedAt: Date;
  public readonly reason: string;

  // ===========================================================================
  // Rehydration
  // ===========================================================================

  public static rehydrate(
    metadata: EventMetadata,
    payload: Record<string, unknown>,
  ): OwnershipTransferCompletedEvent {
    const publicId = this.getRequiredString(payload, 'publicId');
    const changeRequestPublicId = this.getRequiredString(
      payload,
      'changeRequestPublicId',
    );
    const previousOwnerIdentityPublicId = this.getRequiredString(
      payload,
      'previousOwnerIdentityPublicId',
    );
    const newOwnerIdentityPublicId = this.getRequiredString(
      payload,
      'newOwnerIdentityPublicId',
    );
    const completedByIdentityPublicId = this.getRequiredString(
      payload,
      'completedByIdentityPublicId',
    );
    const completedAt = this.getRequiredDate(payload, 'completedAt');
    const reason = this.getRequiredString(payload, 'reason');

    return new OwnershipTransferCompletedEvent(
      metadata.aggregateId,
      new PlatformOwnerPublicId(publicId),
      new PlatformOwnershipChangeRequestPublicId(changeRequestPublicId),
      new PlatformOwnerIdentityPublicId(previousOwnerIdentityPublicId),
      new PlatformOwnerIdentityPublicId(newOwnerIdentityPublicId),
      new PlatformOwnershipActorPublicId(completedByIdentityPublicId),
      completedAt,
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
      changeRequestPublicId: this.changeRequestPublicId.toString(),
      previousOwnerIdentityPublicId:
        this.previousOwnerIdentityPublicId.toString(),
      newOwnerIdentityPublicId: this.newOwnerIdentityPublicId.toString(),
      completedByIdentityPublicId: this.completedByIdentityPublicId.toString(),
      completedAt: this.completedAt.toISOString(),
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
        `Invalid OwnershipTransferCompleted event payload: ${field} must be a non-empty string.`,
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
        `Invalid OwnershipTransferCompleted event payload: ${field} must be a valid date.`,
      );
    }

    return date;
  }
}
