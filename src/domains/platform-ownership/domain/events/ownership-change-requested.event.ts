import type { EventMetadata } from '../../../../foundation/kernel/domain/domain-event';
import { DomainEvent } from '../../../../foundation/kernel/domain/domain-event';

import { PlatformOwnershipChangeRequestPublicId } from '../value-objects/platform-ownership-change-request-public-id.vo';
import { PlatformOwnerIdentityPublicId } from '../value-objects/platform-owner-identity-public-id.vo';
import { PlatformOwnershipActorPublicId } from '../value-objects/platform-ownership-actor-public-id.vo';
import { PlatformOwnershipReason } from '../value-objects/platform-ownership-reason.vo';

export class OwnershipChangeRequestedEvent extends DomainEvent {
  constructor(
    aggregateId: string,
    changeRequestPublicId: PlatformOwnershipChangeRequestPublicId,
    currentOwnerIdentityPublicId: PlatformOwnerIdentityPublicId,
    proposedOwnerIdentityPublicId: PlatformOwnerIdentityPublicId,
    requestedByIdentityPublicId: PlatformOwnershipActorPublicId,
    reason: PlatformOwnershipReason,
    requestedAt: Date,
    expiresAt: Date | undefined,
    correlationId: string,
    causationId?: string,
    eventVersion = 1,
    eventSchemaVersion = '1.0.0',
    restoredMetadata?: EventMetadata,
  ) {
    super(
      aggregateId,
      'PlatformOwnership',
      'OwnershipChangeRequested',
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
    this.requestedByIdentityPublicId = requestedByIdentityPublicId;
    this.reason = reason;
    this.requestedAt = new Date(requestedAt);
    this.expiresAt = expiresAt !== undefined ? new Date(expiresAt) : undefined;
  }

  public readonly changeRequestPublicId: PlatformOwnershipChangeRequestPublicId;
  public readonly currentOwnerIdentityPublicId: PlatformOwnerIdentityPublicId;
  public readonly proposedOwnerIdentityPublicId: PlatformOwnerIdentityPublicId;
  public readonly requestedByIdentityPublicId: PlatformOwnershipActorPublicId;
  public readonly reason: PlatformOwnershipReason;
  public readonly requestedAt: Date;
  public readonly expiresAt: Date | undefined;

  // ===========================================================================
  // Rehydration
  // ===========================================================================

  public static rehydrate(
    metadata: EventMetadata,
    payload: Record<string, unknown>,
  ): OwnershipChangeRequestedEvent {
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

    const requestedByIdentityPublicId = this.getRequiredString(
      payload,
      'requestedByIdentityPublicId',
    );

    const reason = this.getRequiredString(payload, 'reason');

    const requestedAt = this.getRequiredDate(payload, 'requestedAt');

    const expiresAt =
      payload.expiresAt !== undefined
        ? this.getRequiredDate(payload, 'expiresAt')
        : undefined;

    return new OwnershipChangeRequestedEvent(
      metadata.aggregateId,
      new PlatformOwnershipChangeRequestPublicId(changeRequestPublicId),
      new PlatformOwnerIdentityPublicId(currentOwnerIdentityPublicId),
      new PlatformOwnerIdentityPublicId(proposedOwnerIdentityPublicId),
      new PlatformOwnershipActorPublicId(requestedByIdentityPublicId),
      PlatformOwnershipReason.create(reason),
      requestedAt,
      expiresAt,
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
      requestedByIdentityPublicId: this.requestedByIdentityPublicId.toString(),
      reason: this.reason.toString(),
      requestedAt: this.requestedAt.toISOString(),
      expiresAt: this.expiresAt?.toISOString(),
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
        `Invalid OwnershipChangeRequested event payload: ${field} must be a non-empty string.`,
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
        `Invalid OwnershipChangeRequested event payload: ${field} must be a valid date.`,
      );
    }

    return date;
  }
}
