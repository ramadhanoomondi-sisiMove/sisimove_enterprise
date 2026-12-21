// -----------------------------------------------------------------------------
// Authentication — Locked Domain Event
// -----------------------------------------------------------------------------

// -----------------------------------------------------------------------------
// Foundation
// -----------------------------------------------------------------------------

import type { EventMetadata } from '../../../../foundation/kernel/domain/domain-event';

// -----------------------------------------------------------------------------
// Authentication
// -----------------------------------------------------------------------------

import { AuthenticationDomainEvent } from './authentication-domain.event';

// -----------------------------------------------------------------------------
// Event
// -----------------------------------------------------------------------------

/**
 * Raised when an Authentication aggregate is locked.
 *
 * The event records the Authentication lifecycle transition to LOCKED.
 *
 * Security-sensitive authentication credentials are intentionally excluded
 * from the event payload.
 */
export class AuthenticationLockedEvent extends AuthenticationDomainEvent {
  // ---------------------------------------------------------------------------
  // Constructor
  // ---------------------------------------------------------------------------

  public constructor(
    authenticationId: string,
    public readonly publicId: string,
    public readonly identityPublicId: string,
    public readonly lockReason: string,
    lockedAt: Date,
    lockedUntil: Date | undefined,
    correlationId?: string,
    causationId?: string,
    eventVersion = 1,
    eventSchemaVersion = '1.0.0',
    restoredMetadata?: EventMetadata,
  ) {
    super(
      authenticationId,
      'Authentication',
      'AuthenticationLocked',
      correlationId,
      causationId,
      eventVersion,
      eventSchemaVersion,
      restoredMetadata,
    );

    this.lockedAt = new Date(lockedAt.getTime());
    this.lockedUntil =
      lockedUntil !== undefined ? new Date(lockedUntil.getTime()) : undefined;

    Object.freeze(this);
  }

  // ---------------------------------------------------------------------------
  // Properties
  // ---------------------------------------------------------------------------

  public readonly lockedAt: Date;

  public readonly lockedUntil: Date | undefined;

  // ---------------------------------------------------------------------------
  // Rehydration
  // ---------------------------------------------------------------------------

  /**
   * Reconstructs an AuthenticationLockedEvent from persisted event metadata
   * and payload.
   *
   * The original event metadata is preserved during reconstruction.
   */
  public static rehydrate(
    metadata: EventMetadata,
    payload: Record<string, unknown>,
  ): AuthenticationLockedEvent {
    if (!metadata || typeof metadata !== 'object') {
      throw new Error(
        'AuthenticationLockedEvent rehydration requires metadata.',
      );
    }

    if (metadata.aggregateType !== 'Authentication') {
      throw new Error(
        'AuthenticationLockedEvent requires aggregate type Authentication.',
      );
    }

    if (metadata.eventName !== 'AuthenticationLocked') {
      throw new Error(
        'AuthenticationLockedEvent received an invalid event name.',
      );
    }

    if (
      typeof metadata.aggregateId !== 'string' ||
      metadata.aggregateId.trim().length === 0
    ) {
      throw new Error(
        'AuthenticationLockedEvent requires a valid aggregate ID.',
      );
    }

    if (!Number.isInteger(metadata.eventVersion) || metadata.eventVersion < 1) {
      throw new Error(
        'AuthenticationLockedEvent requires a valid event version.',
      );
    }

    if (!payload || typeof payload !== 'object' || Array.isArray(payload)) {
      throw new Error('AuthenticationLockedEvent requires a valid payload.');
    }

    const publicId = payload.publicId;
    const identityPublicId = payload.identityPublicId;
    const lockReason = payload.lockReason;
    const lockedAt = payload.lockedAt;
    const lockedUntil = payload.lockedUntil;

    if (typeof publicId !== 'string' || publicId.trim().length === 0) {
      throw new Error('AuthenticationLockedEvent payload requires publicId.');
    }

    if (
      typeof identityPublicId !== 'string' ||
      identityPublicId.trim().length === 0
    ) {
      throw new Error(
        'AuthenticationLockedEvent payload requires identityPublicId.',
      );
    }

    if (typeof lockReason !== 'string' || lockReason.trim().length === 0) {
      throw new Error(
        'AuthenticationLockedEvent payload requires a valid lockReason.',
      );
    }

    const restoredLockedAt =
      lockedAt instanceof Date
        ? new Date(lockedAt.getTime())
        : typeof lockedAt === 'string' || typeof lockedAt === 'number'
          ? new Date(lockedAt)
          : null;

    if (!restoredLockedAt || Number.isNaN(restoredLockedAt.getTime())) {
      throw new Error(
        'AuthenticationLockedEvent payload requires a valid lockedAt date.',
      );
    }

    let restoredLockedUntil: Date | undefined;

    if (lockedUntil !== undefined && lockedUntil !== null) {
      const parsedLockedUntil =
        lockedUntil instanceof Date
          ? new Date(lockedUntil.getTime())
          : typeof lockedUntil === 'string' || typeof lockedUntil === 'number'
            ? new Date(lockedUntil)
            : null;

      if (!parsedLockedUntil || Number.isNaN(parsedLockedUntil.getTime())) {
        throw new Error(
          'AuthenticationLockedEvent payload contains an invalid lockedUntil date.',
        );
      }

      restoredLockedUntil = parsedLockedUntil;
    }

    return new AuthenticationLockedEvent(
      metadata.aggregateId,
      publicId,
      identityPublicId,
      lockReason,
      restoredLockedAt,
      restoredLockedUntil,
      metadata.correlationId,
      metadata.causationId,
      metadata.eventVersion,
      metadata.eventSchemaVersion,
      metadata,
    );
  }

  // ---------------------------------------------------------------------------
  // Payload
  // ---------------------------------------------------------------------------

  /**
   * Returns the event-specific payload.
   *
   * Aggregate identity remains in DomainEvent.metadata and is therefore not
   * duplicated in the event payload.
   */
  protected getPayload(): Record<string, unknown> {
    return {
      ...this.getBasePayload(),
      publicId: this.publicId,
      identityPublicId: this.identityPublicId,
      lockReason: this.lockReason,
      lockedAt: this.lockedAt.toISOString(),
      lockedUntil: this.lockedUntil?.toISOString(),
    };
  }
}
