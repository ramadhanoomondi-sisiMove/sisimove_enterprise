import type { EventMetadata } from '../../../../foundation/kernel/domain/domain-event';
import { DomainEvent } from '../../../../foundation/kernel/domain/domain-event';

import { PlatformOwnershipChangeRequestPublicId } from '../value-objects/platform-ownership-change-request-public-id.vo';
import { PlatformOwnerIdentityPublicId } from '../value-objects/platform-owner-identity-public-id.vo';
import { PlatformOwnershipActorPublicId } from '../value-objects/platform-ownership-actor-public-id.vo';

export class OwnershipChangeCancelledEvent extends DomainEvent {
  constructor(
    aggregateId: string,
    changeRequestPublicId: PlatformOwnershipChangeRequestPublicId,
    currentOwnerIdentityPublicId: PlatformOwnerIdentityPublicId,
    proposedOwnerIdentityPublicId: PlatformOwnerIdentityPublicId,
    cancelledByIdentityPublicId: PlatformOwnershipActorPublicId,
    cancellationReason: string,
    cancelledAt: Date,
    correlationId: string,
    causationId?: string,
    eventVersion = 1,
    eventSchemaVersion = '1.0.0',
    restoredMetadata?: EventMetadata,
  ) {
    super(
      aggregateId,
      'PlatformOwnership',
      'OwnershipChangeCancelled',
      correlationId,
      causationId,
      eventVersion,
      eventSchemaVersion,
      'SisiMove Enterprise',
      restoredMetadata,
    );

    this.changeRequestPublicId = changeRequestPublicId;
    this.currentOwnerIdentityPublicId = currentOwnerIdentityPublicId;
    this.proposedOwnerIdentityPublicId = proposedOwnerIdentityPublicId;
    this.cancelledByIdentityPublicId = cancelledByIdentityPublicId;
    this.cancellationReason = cancellationReason;
    this.cancelledAt = new Date(cancelledAt);
  }

  public readonly changeRequestPublicId: PlatformOwnershipChangeRequestPublicId;
  public readonly currentOwnerIdentityPublicId: PlatformOwnerIdentityPublicId;
  public readonly proposedOwnerIdentityPublicId: PlatformOwnerIdentityPublicId;
  public readonly cancelledByIdentityPublicId: PlatformOwnershipActorPublicId;
  public readonly cancellationReason: string;
  public readonly cancelledAt: Date;

  // ===========================================================================
  // Rehydration
  // ===========================================================================

  public static rehydrate(
    metadata: EventMetadata,
    payload: Record<string, unknown>,
  ): OwnershipChangeCancelledEvent {
    const changeRequestPublicId = this.getRequiredString(
      payload,
      'changeRequestPublicId',
    );

    const currentOwnerIdentityPublicId = this.getRequiredString(
      payload,
      'currentOwnerIdentityPublicId',
    );

    const proposedOwnerIdentityPublicId = this.getRequiredString(
      payload,
      'proposedOwnerIdentityPublicId',
    );

    const cancelledByIdentityPublicId = this.getRequiredString(
      payload,
      'cancelledByIdentityPublicId',
    );

    const cancellationReason = this.getRequiredString(
      payload,
      'cancellationReason',
    );

    const cancelledAt = this.getRequiredDate(payload, 'cancelledAt');

    return new OwnershipChangeCancelledEvent(
      metadata.aggregateId,
      new PlatformOwnershipChangeRequestPublicId(changeRequestPublicId),
      new PlatformOwnerIdentityPublicId(currentOwnerIdentityPublicId),
      new PlatformOwnerIdentityPublicId(proposedOwnerIdentityPublicId),
      new PlatformOwnershipActorPublicId(cancelledByIdentityPublicId),
      cancellationReason,
      cancelledAt,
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
      changeRequestPublicId: this.changeRequestPublicId.toString(),
      currentOwnerIdentityPublicId:
        this.currentOwnerIdentityPublicId.toString(),
      proposedOwnerIdentityPublicId:
        this.proposedOwnerIdentityPublicId.toString(),
      cancelledByIdentityPublicId: this.cancelledByIdentityPublicId.toString(),
      cancellationReason: this.cancellationReason,
      cancelledAt: this.cancelledAt.toISOString(),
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
        `Invalid OwnershipChangeCancelled event payload: ${field} must be a non-empty string.`,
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
        `Invalid OwnershipChangeCancelled event payload: ${field} must be a valid date.`,
      );
    }

    return date;
  }
}
