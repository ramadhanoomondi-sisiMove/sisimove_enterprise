// -----------------------------------------------------------------------------
// Recovery — Expired Domain Event
// -----------------------------------------------------------------------------

// -----------------------------------------------------------------------------
// Foundation
// -----------------------------------------------------------------------------

import type { EventMetadata } from '../../../../foundation/kernel/domain/domain-event';

// -----------------------------------------------------------------------------
// Recovery
// -----------------------------------------------------------------------------

import { RecoveryDomainEvent } from './recovery-domain.event';

// -----------------------------------------------------------------------------
// Event
// -----------------------------------------------------------------------------

/**
 * Raised when a Recovery aggregate expires.
 *
 * The event records the Recovery expiration transition without exposing
 * recovery tokens, token hashes, credentials, or other security-sensitive
 * material.
 */
export class RecoveryExpiredEvent extends RecoveryDomainEvent {
  // ===========================================================================
  // Constructor
  // ===========================================================================

  public constructor(
    recoveryId: string,
    public readonly publicId: string,
    public readonly identityPublicId: string,
    public readonly type: string,
    public readonly status: string,
    expiresAt: Date,
    correlationId?: string,
    causationId?: string,
    eventVersion = 1,
    eventSchemaVersion = '1.0.0',
    restoredMetadata?: EventMetadata,
  ) {
    super(
      recoveryId,
      'Recovery',
      'RecoveryExpired',
      correlationId,
      causationId,
      eventVersion,
      eventSchemaVersion,
      restoredMetadata,
    );

    this.expiresAt = new Date(expiresAt.getTime());

    Object.freeze(this);
  }

  // ===========================================================================
  // Properties
  // ===========================================================================

  public readonly expiresAt: Date;

  // ===========================================================================
  // Rehydration
  // ===========================================================================

  /**
   * Reconstructs a RecoveryExpiredEvent from persisted event metadata
   * and payload.
   *
   * Original event metadata is preserved during reconstruction.
   */
  public static rehydrate(
    metadata: EventMetadata,
    payload: Record<string, unknown>,
  ): RecoveryExpiredEvent {
    if (!metadata || typeof metadata !== 'object') {
      throw new Error('RecoveryExpiredEvent rehydration requires metadata.');
    }

    if (metadata.aggregateType !== 'Recovery') {
      throw new Error('RecoveryExpiredEvent requires aggregate type Recovery.');
    }

    if (metadata.eventName !== 'RecoveryExpired') {
      throw new Error('RecoveryExpiredEvent received an invalid event name.');
    }

    if (
      typeof metadata.aggregateId !== 'string' ||
      metadata.aggregateId.trim().length === 0
    ) {
      throw new Error('RecoveryExpiredEvent requires a valid aggregate ID.');
    }

    if (
      typeof metadata.eventVersion !== 'number' ||
      !Number.isInteger(metadata.eventVersion) ||
      metadata.eventVersion < 1
    ) {
      throw new Error('RecoveryExpiredEvent requires a valid event version.');
    }

    if (!payload || typeof payload !== 'object' || Array.isArray(payload)) {
      throw new Error('RecoveryExpiredEvent requires a valid payload.');
    }

    const publicId = payload.publicId;
    const identityPublicId = payload.identityPublicId;
    const type = payload.type;
    const status = payload.status;
    const expiresAt = payload.expiresAt;

    if (typeof publicId !== 'string' || publicId.trim().length === 0) {
      throw new Error('RecoveryExpiredEvent payload requires publicId.');
    }

    if (
      typeof identityPublicId !== 'string' ||
      identityPublicId.trim().length === 0
    ) {
      throw new Error(
        'RecoveryExpiredEvent payload requires identityPublicId.',
      );
    }

    if (typeof type !== 'string' || type.trim().length === 0) {
      throw new Error('RecoveryExpiredEvent payload requires a valid type.');
    }

    if (typeof status !== 'string' || status.trim().length === 0) {
      throw new Error('RecoveryExpiredEvent payload requires a valid status.');
    }

    const restoredExpiresAt =
      expiresAt instanceof Date
        ? new Date(expiresAt.getTime())
        : typeof expiresAt === 'string' || typeof expiresAt === 'number'
          ? new Date(expiresAt)
          : null;

    if (!restoredExpiresAt || Number.isNaN(restoredExpiresAt.getTime())) {
      throw new Error(
        'RecoveryExpiredEvent payload requires a valid expiresAt date.',
      );
    }

    return new RecoveryExpiredEvent(
      metadata.aggregateId,
      publicId,
      identityPublicId,
      type,
      status,
      restoredExpiresAt,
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
   * Recovery aggregate identity remains in DomainEvent.metadata and is
   * therefore not duplicated in the event payload.
   *
   * Recovery-token hashes and other security-sensitive material are
   * intentionally excluded.
   */
  protected getPayload(): Record<string, unknown> {
    return {
      ...this.getBasePayload(),
      publicId: this.publicId,
      identityPublicId: this.identityPublicId,
      type: this.type,
      status: this.status,
      expiresAt: this.expiresAt.toISOString(),
    };
  }
}
