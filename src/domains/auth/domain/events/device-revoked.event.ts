// -----------------------------------------------------------------------------
// Device — Revoked Domain Event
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
 * Raised when a Device aggregate is revoked.
 *
 * The event records the Device revocation transition without exposing the
 * device fingerprint or any authentication-sensitive material.
 */
export class DeviceRevokedEvent extends DeviceDomainEvent {
  // ===========================================================================
  // Constructor
  // ===========================================================================

  public constructor(
    deviceId: string,
    public readonly publicId: string,
    public readonly identityPublicId: string,
    public readonly status: string,
    revokedAt: Date,
    correlationId?: string,
    causationId?: string,
    eventVersion = 1,
    eventSchemaVersion = '1.0.0',
    restoredMetadata?: EventMetadata,
  ) {
    super(
      deviceId,
      'Device',
      'DeviceRevoked',
      correlationId,
      causationId,
      eventVersion,
      eventSchemaVersion,
      restoredMetadata,
    );

    this.revokedAt = new Date(revokedAt.getTime());

    Object.freeze(this);
  }

  // ===========================================================================
  // Properties
  // ===========================================================================

  public readonly revokedAt: Date;

  // ===========================================================================
  // Rehydration
  // ===========================================================================

  /**
   * Reconstructs a DeviceRevokedEvent from persisted event metadata
   * and payload.
   *
   * The original event metadata is preserved during reconstruction.
   */
  public static rehydrate(
    metadata: EventMetadata,
    payload: Record<string, unknown>,
  ): DeviceRevokedEvent {
    if (!metadata || typeof metadata !== 'object') {
      throw new Error('DeviceRevokedEvent rehydration requires metadata.');
    }

    if (metadata.aggregateType !== 'Device') {
      throw new Error('DeviceRevokedEvent requires aggregate type Device.');
    }

    if (metadata.eventName !== 'DeviceRevoked') {
      throw new Error('DeviceRevokedEvent received an invalid event name.');
    }

    if (
      typeof metadata.aggregateId !== 'string' ||
      metadata.aggregateId.trim().length === 0
    ) {
      throw new Error('DeviceRevokedEvent requires a valid aggregate ID.');
    }

    if (!Number.isInteger(metadata.eventVersion) || metadata.eventVersion < 1) {
      throw new Error('DeviceRevokedEvent requires a valid event version.');
    }

    if (!payload || typeof payload !== 'object' || Array.isArray(payload)) {
      throw new Error('DeviceRevokedEvent requires a valid payload.');
    }

    const publicId = payload.publicId;
    const identityPublicId = payload.identityPublicId;
    const status = payload.status;
    const revokedAt = payload.revokedAt;

    if (typeof publicId !== 'string' || publicId.trim().length === 0) {
      throw new Error('DeviceRevokedEvent payload requires publicId.');
    }

    if (
      typeof identityPublicId !== 'string' ||
      identityPublicId.trim().length === 0
    ) {
      throw new Error('DeviceRevokedEvent payload requires identityPublicId.');
    }

    if (typeof status !== 'string' || status.trim().length === 0) {
      throw new Error('DeviceRevokedEvent payload requires a valid status.');
    }

    const restoredRevokedAt =
      revokedAt instanceof Date
        ? new Date(revokedAt.getTime())
        : typeof revokedAt === 'string' || typeof revokedAt === 'number'
          ? new Date(revokedAt)
          : null;

    if (!restoredRevokedAt || Number.isNaN(restoredRevokedAt.getTime())) {
      throw new Error(
        'DeviceRevokedEvent payload requires a valid revokedAt date.',
      );
    }

    return new DeviceRevokedEvent(
      metadata.aggregateId,
      publicId,
      identityPublicId,
      status,
      restoredRevokedAt,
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
   * Device aggregate identity remains in DomainEvent.metadata and is
   * therefore not duplicated in the event payload.
   *
   * Security-sensitive Device and authentication material is intentionally
   * excluded.
   */
  protected getPayload(): Record<string, unknown> {
    return {
      ...this.getBasePayload(),
      publicId: this.publicId,
      identityPublicId: this.identityPublicId,
      status: this.status,
      revokedAt: this.revokedAt.toISOString(),
    };
  }
}
