// -----------------------------------------------------------------------------
// Recovery — Cancelled Domain Event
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
 * Raised when a Recovery aggregate is cancelled.
 *
 * The event records the Recovery cancellation transition without exposing
 * recovery tokens, token hashes, credentials, or other security-sensitive
 * material.
 */
export class RecoveryCancelledEvent extends RecoveryDomainEvent {
  // ===========================================================================
  // Constructor
  // ===========================================================================

  public constructor(
    recoveryId: string,
    public readonly publicId: string,
    public readonly identityPublicId: string,
    public readonly type: string,
    public readonly status: string,
    cancelledAt: Date,
    correlationId?: string,
    causationId?: string,
    eventVersion = 1,
    eventSchemaVersion = '1.0.0',
    restoredMetadata?: EventMetadata,
  ) {
    super(
      recoveryId,
      'Recovery',
      'RecoveryCancelled',
      correlationId,
      causationId,
      eventVersion,
      eventSchemaVersion,
      restoredMetadata,
    );

    this.cancelledAt = new Date(cancelledAt.getTime());

    Object.freeze(this);
  }

  // ===========================================================================
  // Properties
  // ===========================================================================

  public readonly cancelledAt: Date;

  // ===========================================================================
  // Rehydration
  // ===========================================================================

  /**
   * Reconstructs a RecoveryCancelledEvent from persisted event metadata
   * and payload.
   *
   * Original event metadata is preserved during reconstruction.
   */
  public static rehydrate(
    metadata: EventMetadata,
    payload: Record<string, unknown>,
  ): RecoveryCancelledEvent {
    if (!metadata || typeof metadata !== 'object') {
      throw new Error('RecoveryCancelledEvent rehydration requires metadata.');
    }

    if (metadata.aggregateType !== 'Recovery') {
      throw new Error(
        'RecoveryCancelledEvent requires aggregate type Recovery.',
      );
    }

    if (metadata.eventName !== 'RecoveryCancelled') {
      throw new Error('RecoveryCancelledEvent received an invalid event name.');
    }

    if (
      typeof metadata.aggregateId !== 'string' ||
      metadata.aggregateId.trim().length === 0
    ) {
      throw new Error('RecoveryCancelledEvent requires a valid aggregate ID.');
    }

    if (
      typeof metadata.eventVersion !== 'number' ||
      !Number.isInteger(metadata.eventVersion) ||
      metadata.eventVersion < 1
    ) {
      throw new Error('RecoveryCancelledEvent requires a valid event version.');
    }

    if (!payload || typeof payload !== 'object' || Array.isArray(payload)) {
      throw new Error('RecoveryCancelledEvent requires a valid payload.');
    }

    const publicId = payload.publicId;
    const identityPublicId = payload.identityPublicId;
    const type = payload.type;
    const status = payload.status;
    const cancelledAt = payload.cancelledAt;

    if (typeof publicId !== 'string' || publicId.trim().length === 0) {
      throw new Error('RecoveryCancelledEvent payload requires publicId.');
    }

    if (
      typeof identityPublicId !== 'string' ||
      identityPublicId.trim().length === 0
    ) {
      throw new Error(
        'RecoveryCancelledEvent payload requires identityPublicId.',
      );
    }

    if (typeof type !== 'string' || type.trim().length === 0) {
      throw new Error('RecoveryCancelledEvent payload requires a valid type.');
    }

    if (typeof status !== 'string' || status.trim().length === 0) {
      throw new Error(
        'RecoveryCancelledEvent payload requires a valid status.',
      );
    }

    const restoredCancelledAt =
      cancelledAt instanceof Date
        ? new Date(cancelledAt.getTime())
        : typeof cancelledAt === 'string' || typeof cancelledAt === 'number'
          ? new Date(cancelledAt)
          : null;

    if (!restoredCancelledAt || Number.isNaN(restoredCancelledAt.getTime())) {
      throw new Error(
        'RecoveryCancelledEvent payload requires a valid cancelledAt date.',
      );
    }

    return new RecoveryCancelledEvent(
      metadata.aggregateId,
      publicId,
      identityPublicId,
      type,
      status,
      restoredCancelledAt,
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
      cancelledAt: this.cancelledAt.toISOString(),
    };
  }
}
