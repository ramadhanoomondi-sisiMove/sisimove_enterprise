import type { EventMetadata } from '../../../../foundation/kernel/domain/domain-event';
import { DomainEvent } from '../../../../foundation/kernel/domain/domain-event';

import { PlatformOwnerPublicId } from '../value-objects/platform-owner-public-id.vo';
import { PlatformOwnerIdentityPublicId } from '../value-objects/platform-owner-identity-public-id.vo';
import { PlatformOwnershipActorPublicId } from '../value-objects/platform-ownership-actor-public-id.vo';

export class OwnershipRecoveryCompletedEvent extends DomainEvent {
  constructor(
    aggregateId: string,
    publicId: PlatformOwnerPublicId,
    previousOwnerIdentityPublicId: PlatformOwnerIdentityPublicId,
    recoveredOwnerIdentityPublicId: PlatformOwnerIdentityPublicId,
    completedByIdentityPublicId: PlatformOwnershipActorPublicId,
    reason: string,
    completedAt: Date,
    correlationId: string,
    causationId?: string,
    eventVersion = 1,
    eventSchemaVersion = '1.0.0',
    restoredMetadata?: EventMetadata,
  ) {
    super(
      aggregateId,
      'PlatformOwnership',
      'OwnershipRecoveryCompleted',
      correlationId,
      causationId,
      eventVersion,
      eventSchemaVersion,
      'SisiMove Enterprise',
      restoredMetadata,
    );

    this.publicId = publicId;
    this.previousOwnerIdentityPublicId = previousOwnerIdentityPublicId;
    this.recoveredOwnerIdentityPublicId = recoveredOwnerIdentityPublicId;
    this.completedByIdentityPublicId = completedByIdentityPublicId;
    this.reason = reason;
    this.completedAt = new Date(completedAt);
  }

  public readonly publicId: PlatformOwnerPublicId;
  public readonly previousOwnerIdentityPublicId: PlatformOwnerIdentityPublicId;
  public readonly recoveredOwnerIdentityPublicId: PlatformOwnerIdentityPublicId;
  public readonly completedByIdentityPublicId: PlatformOwnershipActorPublicId;
  public readonly reason: string;
  public readonly completedAt: Date;

  // ===========================================================================
  // Rehydration
  // ===========================================================================

  public static rehydrate(
    metadata: EventMetadata,
    payload: Record<string, unknown>,
  ): OwnershipRecoveryCompletedEvent {
    const publicId = this.getRequiredString(payload, 'publicId');

    const previousOwnerIdentityPublicId = this.getRequiredString(
      payload,
      'previousOwnerIdentityPublicId',
    );

    const recoveredOwnerIdentityPublicId = this.getRequiredString(
      payload,
      'recoveredOwnerIdentityPublicId',
    );

    const completedByIdentityPublicId = this.getRequiredString(
      payload,
      'completedByIdentityPublicId',
    );

    const reason = this.getRequiredString(payload, 'reason');

    const completedAt = this.getRequiredDate(payload, 'completedAt');

    return new OwnershipRecoveryCompletedEvent(
      metadata.aggregateId,
      new PlatformOwnerPublicId(publicId),
      new PlatformOwnerIdentityPublicId(previousOwnerIdentityPublicId),
      new PlatformOwnerIdentityPublicId(recoveredOwnerIdentityPublicId),
      new PlatformOwnershipActorPublicId(completedByIdentityPublicId),
      reason,
      completedAt,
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
      recoveredOwnerIdentityPublicId:
        this.recoveredOwnerIdentityPublicId.toString(),
      completedByIdentityPublicId: this.completedByIdentityPublicId.toString(),
      reason: this.reason,
      completedAt: this.completedAt.toISOString(),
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
        `Invalid OwnershipRecoveryCompleted event payload: ${field} must be a non-empty string.`,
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
        `Invalid OwnershipRecoveryCompleted event payload: ${field} must be a valid date.`,
      );
    }

    return date;
  }
}
