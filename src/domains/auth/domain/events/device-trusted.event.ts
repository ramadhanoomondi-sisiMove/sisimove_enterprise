// -----------------------------------------------------------------------------
// Device — Trusted Domain Event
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
 * Raised when a Device aggregate is marked as trusted.
 *
 * The event records the Device trust-state transition without exposing
 * authentication credentials, device secrets, or other security-sensitive
 * material.
 */
export class DeviceTrustedEvent extends DeviceDomainEvent {
  // ===========================================================================
  // Constructor
  // ===========================================================================

  public constructor(
    deviceId: string,
    public readonly publicId: string,
    public readonly identityPublicId: string,
    public readonly trusted: boolean,
    trustedAt: Date,
    correlationId?: string,
    causationId?: string,
    eventVersion = 1,
    eventSchemaVersion = '1.0.0',
    restoredMetadata?: EventMetadata,
  ) {
    super(
      deviceId,
      'Device',
      'DeviceTrusted',
      correlationId,
      causationId,
      eventVersion,
      eventSchemaVersion,
      restoredMetadata,
    );

    this.trustedAt = new Date(trustedAt.getTime());

    Object.freeze(this);
  }

  // ===========================================================================
  // Properties
  // ===========================================================================

  public readonly trustedAt: Date;

  // ===========================================================================
  // Rehydration
  // ===========================================================================

  /**
   * Reconstructs a DeviceTrustedEvent from persisted event metadata
   * and payload.
   *
   * The original event metadata is preserved during reconstruction.
   */
  public static rehydrate(
    metadata: EventMetadata,
    payload: Record<string, unknown>,
  ): DeviceTrustedEvent {
    if (!metadata || typeof metadata !== 'object') {
      throw new Error('DeviceTrustedEvent rehydration requires metadata.');
    }

    if (metadata.aggregateType !== 'Device') {
      throw new Error('DeviceTrustedEvent requires aggregate type Device.');
    }

    if (metadata.eventName !== 'DeviceTrusted') {
      throw new Error('DeviceTrustedEvent received an invalid event name.');
    }

    if (
      typeof metadata.aggregateId !== 'string' ||
      metadata.aggregateId.trim().length === 0
    ) {
      throw new Error('DeviceTrustedEvent requires a valid aggregate ID.');
    }

    if (!Number.isInteger(metadata.eventVersion) || metadata.eventVersion < 1) {
      throw new Error('DeviceTrustedEvent requires a valid event version.');
    }

    if (!payload || typeof payload !== 'object' || Array.isArray(payload)) {
      throw new Error('DeviceTrustedEvent requires a valid payload.');
    }

    const publicId = payload.publicId;
    const identityPublicId = payload.identityPublicId;
    const trusted = payload.trusted;
    const trustedAt = payload.trustedAt;

    if (typeof publicId !== 'string' || publicId.trim().length === 0) {
      throw new Error('DeviceTrustedEvent payload requires publicId.');
    }

    if (
      typeof identityPublicId !== 'string' ||
      identityPublicId.trim().length === 0
    ) {
      throw new Error('DeviceTrustedEvent payload requires identityPublicId.');
    }

    if (typeof trusted !== 'boolean') {
      throw new Error(
        'DeviceTrustedEvent payload requires a valid trusted boolean.',
      );
    }

    const restoredTrustedAt =
      trustedAt instanceof Date
        ? new Date(trustedAt.getTime())
        : typeof trustedAt === 'string' || typeof trustedAt === 'number'
          ? new Date(trustedAt)
          : null;

    if (!restoredTrustedAt || Number.isNaN(restoredTrustedAt.getTime())) {
      throw new Error(
        'DeviceTrustedEvent payload requires a valid trustedAt date.',
      );
    }

    return new DeviceTrustedEvent(
      metadata.aggregateId,
      publicId,
      identityPublicId,
      trusted,
      restoredTrustedAt,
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
   * Security-sensitive authentication material is intentionally excluded.
   */
  protected getPayload(): Record<string, unknown> {
    return {
      ...this.getBasePayload(),
      publicId: this.publicId,
      identityPublicId: this.identityPublicId,
      trusted: this.trusted,
      trustedAt: this.trustedAt.toISOString(),
    };
  }
}
