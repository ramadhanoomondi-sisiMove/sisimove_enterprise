// -----------------------------------------------------------------------------
// Recovery — Created Domain Event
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
 * Raised when a Recovery aggregate is created.
 *
 * The event records the creation of a Recovery without exposing the recovery
 * token, recovery-token hash, credentials, or other security-sensitive
 * material.
 */
export class RecoveryCreatedEvent extends RecoveryDomainEvent {
  // ===========================================================================
  // Constructor
  // ===========================================================================

  public constructor(
    recoveryId: string,
    public readonly publicId: string,
    public readonly identityPublicId: string,
    public readonly type: string,
    public readonly status: string,
    requestedAt: Date,
    expiresAt: Date,
    createdAt: Date,
    correlationId?: string,
    causationId?: string,
    eventVersion = 1,
    eventSchemaVersion = '1.0.0',
    restoredMetadata?: EventMetadata,
  ) {
    super(
      recoveryId,
      'Recovery',
      'RecoveryCreated',
      correlationId,
      causationId,
      eventVersion,
      eventSchemaVersion,
      restoredMetadata,
    );

    this.requestedAt = new Date(requestedAt.getTime());
    this.expiresAt = new Date(expiresAt.getTime());
    this.createdAt = new Date(createdAt.getTime());

    Object.freeze(this);
  }

  // ===========================================================================
  // Properties
  // ===========================================================================

  public readonly requestedAt: Date;
  public readonly expiresAt: Date;
  public readonly createdAt: Date;

  // ===========================================================================
  // Rehydration
  // ===========================================================================

  /**
   * Reconstructs a RecoveryCreatedEvent from persisted event metadata
   * and payload.
   *
   * Original event metadata is preserved during reconstruction.
   */
  public static rehydrate(
    metadata: EventMetadata,
    payload: Record<string, unknown>,
  ): RecoveryCreatedEvent {
    if (!metadata || typeof metadata !== 'object') {
      throw new Error('RecoveryCreatedEvent rehydration requires metadata.');
    }

    if (metadata.aggregateType !== 'Recovery') {
      throw new Error('RecoveryCreatedEvent requires aggregate type Recovery.');
    }

    if (metadata.eventName !== 'RecoveryCreated') {
      throw new Error('RecoveryCreatedEvent received an invalid event name.');
    }

    if (
      typeof metadata.aggregateId !== 'string' ||
      metadata.aggregateId.trim().length === 0
    ) {
      throw new Error('RecoveryCreatedEvent requires a valid aggregate ID.');
    }

    if (
      typeof metadata.eventVersion !== 'number' ||
      !Number.isInteger(metadata.eventVersion) ||
      metadata.eventVersion < 1
    ) {
      throw new Error('RecoveryCreatedEvent requires a valid event version.');
    }

    if (!payload || typeof payload !== 'object' || Array.isArray(payload)) {
      throw new Error('RecoveryCreatedEvent requires a valid payload.');
    }

    const publicId = payload.publicId;
    const identityPublicId = payload.identityPublicId;
    const type = payload.type;
    const status = payload.status;

    if (typeof publicId !== 'string' || publicId.trim().length === 0) {
      throw new Error('RecoveryCreatedEvent payload requires publicId.');
    }

    if (
      typeof identityPublicId !== 'string' ||
      identityPublicId.trim().length === 0
    ) {
      throw new Error(
        'RecoveryCreatedEvent payload requires identityPublicId.',
      );
    }

    if (typeof type !== 'string' || type.trim().length === 0) {
      throw new Error('RecoveryCreatedEvent payload requires a valid type.');
    }

    if (typeof status !== 'string' || status.trim().length === 0) {
      throw new Error('RecoveryCreatedEvent payload requires a valid status.');
    }

    const requestedAt = this.restoreDate(payload.requestedAt, 'requestedAt');

    const expiresAt = this.restoreDate(payload.expiresAt, 'expiresAt');

    const createdAt = this.restoreDate(payload.createdAt, 'createdAt');

    return new RecoveryCreatedEvent(
      metadata.aggregateId,
      publicId,
      identityPublicId,
      type,
      status,
      requestedAt,
      expiresAt,
      createdAt,
      metadata.correlationId,
      metadata.causationId,
      metadata.eventVersion,
      metadata.eventSchemaVersion,
      metadata,
    );
  }

  // ===========================================================================
  // Date Restoration
  // ===========================================================================

  /**
   * Restores and validates a date from a persisted event payload.
   */
  private static restoreDate(value: unknown, fieldName: string): Date {
    const restoredDate =
      value instanceof Date
        ? new Date(value.getTime())
        : typeof value === 'string' || typeof value === 'number'
          ? new Date(value)
          : null;

    if (!restoredDate || Number.isNaN(restoredDate.getTime())) {
      throw new Error(
        `RecoveryCreatedEvent payload requires a valid ${fieldName} date.`,
      );
    }

    return restoredDate;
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
   * The recovery-token hash and all other security-sensitive recovery material
   * are intentionally excluded.
   */
  protected getPayload(): Record<string, unknown> {
    return {
      ...this.getBasePayload(),
      publicId: this.publicId,
      identityPublicId: this.identityPublicId,
      type: this.type,
      status: this.status,
      requestedAt: this.requestedAt.toISOString(),
      expiresAt: this.expiresAt.toISOString(),
      createdAt: this.createdAt.toISOString(),
    };
  }
}
