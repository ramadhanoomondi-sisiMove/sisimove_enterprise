// -----------------------------------------------------------------------------
// Device — Seen Domain Event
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
 * Raised when a Device aggregate is observed.
 *
 * The event records a security-safe Device observation without exposing
 * authentication credentials, secrets, or sensitive device material.
 */
export class DeviceSeenEvent extends DeviceDomainEvent {
  // ===========================================================================
  // Constructor
  // ===========================================================================

  public constructor(
    deviceId: string,
    public readonly publicId: string,
    public readonly identityPublicId: string,
    public readonly status: string,
    seenAt: Date,
    correlationId?: string,
    causationId?: string,
    eventVersion = 1,
    eventSchemaVersion = '1.0.0',
    restoredMetadata?: EventMetadata,
  ) {
    super(
      deviceId,
      'Device',
      'DeviceSeen',
      correlationId,
      causationId,
      eventVersion,
      eventSchemaVersion,
      restoredMetadata,
    );

    this.seenAt = new Date(seenAt.getTime());

    Object.freeze(this);
  }

  // ===========================================================================
  // Properties
  // ===========================================================================

  public readonly seenAt: Date;

  // ===========================================================================
  // Rehydration
  // ===========================================================================

  /**
   * Reconstructs a DeviceSeenEvent from persisted event metadata and payload.
   *
   * The original event metadata is preserved during reconstruction.
   */
  public static rehydrate(
    metadata: EventMetadata,
    payload: Record<string, unknown>,
  ): DeviceSeenEvent {
    if (!metadata || typeof metadata !== 'object') {
      throw new Error('DeviceSeenEvent rehydration requires metadata.');
    }

    if (metadata.aggregateType !== 'Device') {
      throw new Error('DeviceSeenEvent requires aggregate type Device.');
    }

    if (metadata.eventName !== 'DeviceSeen') {
      throw new Error('DeviceSeenEvent received an invalid event name.');
    }

    if (
      typeof metadata.aggregateId !== 'string' ||
      metadata.aggregateId.trim().length === 0
    ) {
      throw new Error('DeviceSeenEvent requires a valid aggregate ID.');
    }

    if (!Number.isInteger(metadata.eventVersion) || metadata.eventVersion < 1) {
      throw new Error('DeviceSeenEvent requires a valid event version.');
    }

    if (!payload || typeof payload !== 'object' || Array.isArray(payload)) {
      throw new Error('DeviceSeenEvent requires a valid payload.');
    }

    const publicId = payload.publicId;
    const identityPublicId = payload.identityPublicId;
    const status = payload.status;
    const seenAt = payload.seenAt;

    if (typeof publicId !== 'string' || publicId.trim().length === 0) {
      throw new Error('DeviceSeenEvent payload requires publicId.');
    }

    if (
      typeof identityPublicId !== 'string' ||
      identityPublicId.trim().length === 0
    ) {
      throw new Error('DeviceSeenEvent payload requires identityPublicId.');
    }

    if (typeof status !== 'string' || status.trim().length === 0) {
      throw new Error('DeviceSeenEvent payload requires a valid status.');
    }

    const restoredSeenAt =
      seenAt instanceof Date
        ? new Date(seenAt.getTime())
        : typeof seenAt === 'string' || typeof seenAt === 'number'
          ? new Date(seenAt)
          : null;

    if (!restoredSeenAt || Number.isNaN(restoredSeenAt.getTime())) {
      throw new Error('DeviceSeenEvent payload requires a valid seenAt date.');
    }

    return new DeviceSeenEvent(
      metadata.aggregateId,
      publicId,
      identityPublicId,
      status,
      restoredSeenAt,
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
   * Authentication credentials, device secrets, and other sensitive security
   * material are intentionally excluded.
   */
  protected getPayload(): Record<string, unknown> {
    return {
      ...this.getBasePayload(),
      publicId: this.publicId,
      identityPublicId: this.identityPublicId,
      status: this.status,
      seenAt: this.seenAt.toISOString(),
    };
  }
}
