import type { EventMetadata } from '../../../../foundation/kernel/domain/domain-event';
import { DomainEvent } from '../../../../foundation/kernel/domain/domain-event';

import { PlatformOwnerPublicId } from '../value-objects/platform-owner-public-id.vo';
import { PlatformOwnerIdentityPublicId } from '../value-objects/platform-owner-identity-public-id.vo';
import { PlatformOwnerAppointedByPublicId } from '../value-objects/platform-owner-appointed-by-public-id.vo';

export class PlatformOwnerInitializedEvent extends DomainEvent {
  constructor(
    aggregateId: string,
    publicId: PlatformOwnerPublicId,
    ownerIdentityPublicId: PlatformOwnerIdentityPublicId,
    appointedAt: Date,
    appointedByIdentityPublicId: PlatformOwnerAppointedByPublicId | undefined,
    correlationId: string,
    causationId?: string,
    eventVersion = 1,
    eventSchemaVersion = '1.0.0',
    restoredMetadata?: EventMetadata,
  ) {
    super(
      aggregateId,
      'PlatformOwnership',
      'PlatformOwnerInitialized',
      correlationId,
      causationId,
      eventVersion,
      eventSchemaVersion,
      'SisiMove Enterprise',
      restoredMetadata,
    );

    this.publicId = publicId;
    this.ownerIdentityPublicId = ownerIdentityPublicId;
    this.appointedAt = new Date(appointedAt);
    this.appointedByIdentityPublicId = appointedByIdentityPublicId;
  }

  public readonly publicId: PlatformOwnerPublicId;

  public readonly ownerIdentityPublicId: PlatformOwnerIdentityPublicId;

  public readonly appointedAt: Date;

  public readonly appointedByIdentityPublicId:
    PlatformOwnerAppointedByPublicId | undefined;

  // ===========================================================================
  // Rehydration
  // ===========================================================================

  public static rehydrate(
    metadata: EventMetadata,
    payload: Record<string, unknown>,
  ): PlatformOwnerInitializedEvent {
    const publicId = this.getRequiredString(payload, 'publicId');

    const ownerIdentityPublicId = this.getRequiredString(
      payload,
      'ownerIdentityPublicId',
    );

    const appointedAt = this.getRequiredDate(payload, 'appointedAt');

    const appointedByIdentityPublicId = payload.appointedByIdentityPublicId;

    if (
      appointedByIdentityPublicId !== undefined &&
      typeof appointedByIdentityPublicId !== 'string'
    ) {
      throw new Error(
        'Invalid PlatformOwnerInitialized event payload: appointedByIdentityPublicId must be a string when provided.',
      );
    }

    return new PlatformOwnerInitializedEvent(
      metadata.aggregateId,
      new PlatformOwnerPublicId(publicId),
      new PlatformOwnerIdentityPublicId(ownerIdentityPublicId),
      appointedAt,
      appointedByIdentityPublicId !== undefined
        ? new PlatformOwnerAppointedByPublicId(appointedByIdentityPublicId)
        : undefined,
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
      appointedAt: this.appointedAt.toISOString(),
      appointedByIdentityPublicId: this.appointedByIdentityPublicId?.toString(),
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
        `Invalid PlatformOwnerInitialized event payload: ${field} must be a non-empty string.`,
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
        `Invalid PlatformOwnerInitialized event payload: ${field} must be a valid date.`,
      );
    }

    return date;
  }
}
