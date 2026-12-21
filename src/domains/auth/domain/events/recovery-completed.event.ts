// -----------------------------------------------------------------------------
// Recovery — Completed Domain Event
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
 * Raised when a Recovery aggregate is completed.
 *
 * The event records the Recovery completion transition without exposing
 * recovery tokens, token hashes, credentials, or other security-sensitive
 * material.
 */
export class RecoveryCompletedEvent extends RecoveryDomainEvent {
  // ===========================================================================
  // Constructor
  // ===========================================================================

  public constructor(
    recoveryId: string,
    public readonly publicId: string,
    public readonly identityPublicId: string,
    public readonly type: string,
    public readonly status: string,
    completedAt: Date,
    correlationId?: string,
    causationId?: string,
    eventVersion = 1,
    eventSchemaVersion = '1.0.0',
    restoredMetadata?: EventMetadata,
  ) {
    super(
      recoveryId,
      'Recovery',
      'RecoveryCompleted',
      correlationId,
      causationId,
      eventVersion,
      eventSchemaVersion,
      restoredMetadata,
    );

    this.completedAt = new Date(completedAt.getTime());

    Object.freeze(this);
  }

  // ===========================================================================
  // Properties
  // ===========================================================================

  public readonly completedAt: Date;

  // ===========================================================================
  // Rehydration
  // ===========================================================================

  /**
   * Reconstructs a RecoveryCompletedEvent from persisted event metadata
   * and payload.
   *
   * Original event metadata is preserved during reconstruction.
   */
  public static rehydrate(
    metadata: EventMetadata,
    payload: Record<string, unknown>,
  ): RecoveryCompletedEvent {
    if (!metadata || typeof metadata !== 'object') {
      throw new Error('RecoveryCompletedEvent rehydration requires metadata.');
    }

    if (metadata.aggregateType !== 'Recovery') {
      throw new Error(
        'RecoveryCompletedEvent requires aggregate type Recovery.',
      );
    }

    if (metadata.eventName !== 'RecoveryCompleted') {
      throw new Error('RecoveryCompletedEvent received an invalid event name.');
    }

    if (
      typeof metadata.aggregateId !== 'string' ||
      metadata.aggregateId.trim().length === 0
    ) {
      throw new Error('RecoveryCompletedEvent requires a valid aggregate ID.');
    }

    if (
      typeof metadata.eventVersion !== 'number' ||
      !Number.isInteger(metadata.eventVersion) ||
      metadata.eventVersion < 1
    ) {
      throw new Error('RecoveryCompletedEvent requires a valid event version.');
    }

    if (!payload || typeof payload !== 'object' || Array.isArray(payload)) {
      throw new Error('RecoveryCompletedEvent requires a valid payload.');
    }

    const publicId = payload.publicId;
    const identityPublicId = payload.identityPublicId;
    const type = payload.type;
    const status = payload.status;
    const completedAt = payload.completedAt;

    if (typeof publicId !== 'string' || publicId.trim().length === 0) {
      throw new Error('RecoveryCompletedEvent payload requires publicId.');
    }

    if (
      typeof identityPublicId !== 'string' ||
      identityPublicId.trim().length === 0
    ) {
      throw new Error(
        'RecoveryCompletedEvent payload requires identityPublicId.',
      );
    }

    if (typeof type !== 'string' || type.trim().length === 0) {
      throw new Error('RecoveryCompletedEvent payload requires a valid type.');
    }

    if (typeof status !== 'string' || status.trim().length === 0) {
      throw new Error(
        'RecoveryCompletedEvent payload requires a valid status.',
      );
    }

    const restoredCompletedAt =
      completedAt instanceof Date
        ? new Date(completedAt.getTime())
        : typeof completedAt === 'string' || typeof completedAt === 'number'
          ? new Date(completedAt)
          : null;

    if (!restoredCompletedAt || Number.isNaN(restoredCompletedAt.getTime())) {
      throw new Error(
        'RecoveryCompletedEvent payload requires a valid completedAt date.',
      );
    }

    return new RecoveryCompletedEvent(
      metadata.aggregateId,
      publicId,
      identityPublicId,
      type,
      status,
      restoredCompletedAt,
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
      completedAt: this.completedAt.toISOString(),
    };
  }
}
