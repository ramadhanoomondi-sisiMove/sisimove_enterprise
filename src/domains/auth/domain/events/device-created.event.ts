// -----------------------------------------------------------------------------
// Device — Created Domain Event
// -----------------------------------------------------------------------------

// -----------------------------------------------------------------------------
// Foundation
// -----------------------------------------------------------------------------

import type { EventMetadata } from '../../../../foundation/kernel/domain/domain-event';

// -----------------------------------------------------------------------------
// Device
// -----------------------------------------------------------------------------

import { DeviceDomainEvent } from './device-domain.event';

// -----------------------------------------------------------------------------
// Event
// -----------------------------------------------------------------------------

/**
 * Raised when a Device aggregate is created.
 *
 * The event records the creation of a Device without exposing device secrets,
 * push tokens, credentials, cryptographic material, or other security-sensitive
 * device data.
 */
export class DeviceCreatedEvent extends DeviceDomainEvent {
  // ===========================================================================
  // Constructor
  // ===========================================================================

  public constructor(
    deviceId: string,
    public readonly publicId: string,
    public readonly identityPublicId: string,
    public readonly status: string,
    public readonly platform: string,
    public readonly type: string,
    public readonly name: string | undefined,
    createdAt: Date,
    correlationId?: string,
    causationId?: string,
    eventVersion = 1,
    eventSchemaVersion = '1.0.0',
    restoredMetadata?: EventMetadata,
  ) {
    super(
      deviceId,
      'Device',
      'DeviceCreated',
      correlationId,
      causationId,
      eventVersion,
      eventSchemaVersion,
      restoredMetadata,
    );

    this.createdAt = new Date(createdAt.getTime());

    Object.freeze(this);
  }

  // ===========================================================================
  // Properties
  // ===========================================================================

  public readonly createdAt: Date;

  // ===========================================================================
  // Rehydration
  // ===========================================================================

  /**
   * Reconstructs a DeviceCreatedEvent from persisted event metadata
   * and payload.
   *
   * Original event metadata is preserved during reconstruction.
   */
  public static rehydrate(
    metadata: EventMetadata,
    payload: Record<string, unknown>,
  ): DeviceCreatedEvent {
    if (!metadata || typeof metadata !== 'object') {
      throw new Error('DeviceCreatedEvent rehydration requires metadata.');
    }

    if (metadata.aggregateType !== 'Device') {
      throw new Error('DeviceCreatedEvent requires aggregate type Device.');
    }

    if (metadata.eventName !== 'DeviceCreated') {
      throw new Error('DeviceCreatedEvent received an invalid event name.');
    }

    if (
      typeof metadata.aggregateId !== 'string' ||
      metadata.aggregateId.trim().length === 0
    ) {
      throw new Error('DeviceCreatedEvent requires a valid aggregate ID.');
    }

    if (
      typeof metadata.eventVersion !== 'number' ||
      !Number.isInteger(metadata.eventVersion) ||
      metadata.eventVersion < 1
    ) {
      throw new Error('DeviceCreatedEvent requires a valid event version.');
    }

    if (!payload || typeof payload !== 'object' || Array.isArray(payload)) {
      throw new Error('DeviceCreatedEvent requires a valid payload.');
    }

    const publicId = payload.publicId;
    const identityPublicId = payload.identityPublicId;
    const status = payload.status;
    const platform = payload.platform;
    const type = payload.type;
    const name = payload.name;

    if (typeof publicId !== 'string' || publicId.trim().length === 0) {
      throw new Error('DeviceCreatedEvent payload requires publicId.');
    }

    if (
      typeof identityPublicId !== 'string' ||
      identityPublicId.trim().length === 0
    ) {
      throw new Error('DeviceCreatedEvent payload requires identityPublicId.');
    }

    if (typeof status !== 'string' || status.trim().length === 0) {
      throw new Error('DeviceCreatedEvent payload requires a valid status.');
    }

    if (typeof platform !== 'string' || platform.trim().length === 0) {
      throw new Error('DeviceCreatedEvent payload requires a valid platform.');
    }

    if (typeof type !== 'string' || type.trim().length === 0) {
      throw new Error('DeviceCreatedEvent payload requires a valid type.');
    }

    if (name !== undefined && name !== null && typeof name !== 'string') {
      throw new Error(
        'DeviceCreatedEvent payload name must be a string or null.',
      );
    }

    const createdAt = payload.createdAt;

    const restoredCreatedAt =
      createdAt instanceof Date
        ? new Date(createdAt.getTime())
        : typeof createdAt === 'string' || typeof createdAt === 'number'
          ? new Date(createdAt)
          : null;

    if (!restoredCreatedAt || Number.isNaN(restoredCreatedAt.getTime())) {
      throw new Error(
        'DeviceCreatedEvent payload requires a valid createdAt date.',
      );
    }

    return new DeviceCreatedEvent(
      metadata.aggregateId,
      publicId,
      identityPublicId,
      status,
      platform,
      type,
      name === null ? undefined : name,
      restoredCreatedAt,
      metadata.correlationId,
      metadata.causationId,
      metadata.eventVersion,
      metadata.eventSchemaVersion,
      metadata,
    );
  }

  // ===========================================================================
  // Payload
  // ===========================================================================

  /**
   * Returns the event-specific payload.
   *
   * Device aggregate identity remains in DomainEvent.metadata and is therefore
   * not duplicated in the event payload.
   *
   * Security-sensitive device material is intentionally excluded.
   */
  protected getPayload(): Record<string, unknown> {
    return {
      ...this.getBasePayload(),
      publicId: this.publicId,
      identityPublicId: this.identityPublicId,
      status: this.status,
      platform: this.platform,
      type: this.type,
      name: this.name,
      createdAt: this.createdAt.toISOString(),
    };
  }
}
