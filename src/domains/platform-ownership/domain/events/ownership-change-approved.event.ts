import type { EventMetadata } from '../../../../foundation/kernel/domain/domain-event';
import { DomainEvent } from '../../../../foundation/kernel/domain/domain-event';

import { PlatformOwnershipChangeRequestPublicId } from '../value-objects/platform-ownership-change-request-public-id.vo';
import { PlatformOwnerIdentityPublicId } from '../value-objects/platform-owner-identity-public-id.vo';
import { PlatformOwnershipActorPublicId } from '../value-objects/platform-ownership-actor-public-id.vo';

export class OwnershipChangeApprovedEvent extends DomainEvent {
  constructor(
    aggregateId: string,
    changeRequestPublicId: PlatformOwnershipChangeRequestPublicId,
    currentOwnerIdentityPublicId: PlatformOwnerIdentityPublicId,
    proposedOwnerIdentityPublicId: PlatformOwnerIdentityPublicId,
    reviewedByIdentityPublicId: PlatformOwnershipActorPublicId,
    approvedAt: Date,
    correlationId: string,
    causationId?: string,
    eventVersion = 1,
    eventSchemaVersion = '1.0.0',
    restoredMetadata?: EventMetadata,
  ) {
    super(
      aggregateId,
      'PlatformOwnership',
      'OwnershipChangeApproved',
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
    this.reviewedByIdentityPublicId = reviewedByIdentityPublicId;
    this.approvedAt = new Date(approvedAt);
  }

  public readonly changeRequestPublicId: PlatformOwnershipChangeRequestPublicId;
  public readonly currentOwnerIdentityPublicId: PlatformOwnerIdentityPublicId;
  public readonly proposedOwnerIdentityPublicId: PlatformOwnerIdentityPublicId;
  public readonly reviewedByIdentityPublicId: PlatformOwnershipActorPublicId;
  public readonly approvedAt: Date;

  // ===========================================================================
  // Rehydration
  // ===========================================================================

  public static rehydrate(
    metadata: EventMetadata,
    payload: Record<string, unknown>,
  ): OwnershipChangeApprovedEvent {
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

    const reviewedByIdentityPublicId = this.getRequiredString(
      payload,
      'reviewedByIdentityPublicId',
    );

    const approvedAt = this.getRequiredDate(payload, 'approvedAt');

    return new OwnershipChangeApprovedEvent(
      metadata.aggregateId,
      new PlatformOwnershipChangeRequestPublicId(changeRequestPublicId),
      new PlatformOwnerIdentityPublicId(currentOwnerIdentityPublicId),
      new PlatformOwnerIdentityPublicId(proposedOwnerIdentityPublicId),
      new PlatformOwnershipActorPublicId(reviewedByIdentityPublicId),
      approvedAt,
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
      reviewedByIdentityPublicId: this.reviewedByIdentityPublicId.toString(),
      approvedAt: this.approvedAt.toISOString(),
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
        `Invalid OwnershipChangeApproved event payload: ${field} must be a non-empty string.`,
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
        `Invalid OwnershipChangeApproved event payload: ${field} must be a valid date.`,
      );
    }

    return date;
  }
}
