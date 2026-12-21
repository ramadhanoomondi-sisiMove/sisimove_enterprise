// -----------------------------------------------------------------------------
// Notification — Failed Domain Event
// -----------------------------------------------------------------------------
//
// Raised by:
//
// NotificationAggregate
//
// Aggregate:
//
// NotificationAggregate
// ├── NotificationEntity
// └── NotificationDeliveryEntity[]
//
// This event represents the transition of a Notification from PENDING to
// FAILED.
//
// Event identity is rooted in the Notification aggregate:
//
// - aggregateId   = notification internal identity
// - aggregateType = Notification
// - eventName     = NotificationFailed
//
// The failure reason is included as domain-level failure information.
//
// Individual delivery failures are represented separately by
// NotificationDeliveryFailedEvent and are not duplicated here.
//
// -----------------------------------------------------------------------------

// -----------------------------------------------------------------------------
// Foundation
// -----------------------------------------------------------------------------

import type { EventMetadata } from '../../../../foundation/kernel/domain/domain-event';

// -----------------------------------------------------------------------------
// Notification Domain Event
// -----------------------------------------------------------------------------

import { NotificationDomainEvent } from './notification-domain.event';

// =============================================================================
// Event
// =============================================================================

/**
 * Raised when a Notification fails.
 *
 * Original event metadata is preserved during reconstruction.
 */
export class NotificationFailedEvent extends NotificationDomainEvent {
  // ===========================================================================
  // Constructor
  // ===========================================================================

  public constructor(
    notificationId: string,
    public readonly publicId: string,
    public readonly recipientPublicId: string,
    public readonly type: string,
    public readonly priority: string,
    public readonly status: string,
    public readonly failureReason: string,
    failedAt: Date,
    correlationId?: string,
    causationId?: string,
    eventVersion = 1,
    eventSchemaVersion = '1.0.0',
    restoredMetadata?: EventMetadata,
  ) {
    super(
      notificationId,
      'Notification',
      'NotificationFailed',
      correlationId,
      causationId,
      eventVersion,
      eventSchemaVersion,
      restoredMetadata,
    );

    this.failedAt = new Date(failedAt.getTime());

    Object.freeze(this);
  }

  // ===========================================================================
  // Properties
  // ===========================================================================

  public readonly failedAt: Date;

  // ===========================================================================
  // Rehydration
  // ===========================================================================

  /**
   * Reconstructs a NotificationFailedEvent from persisted event metadata
   * and payload.
   *
   * Original event metadata is preserved during reconstruction.
   */
  public static rehydrate(
    metadata: EventMetadata,
    payload: Record<string, unknown>,
  ): NotificationFailedEvent {
    if (!metadata || typeof metadata !== 'object') {
      throw new Error('NotificationFailedEvent rehydration requires metadata.');
    }

    if (metadata.aggregateType !== 'Notification') {
      throw new Error(
        'NotificationFailedEvent requires aggregate type Notification.',
      );
    }

    if (metadata.eventName !== 'NotificationFailed') {
      throw new Error(
        'NotificationFailedEvent received an invalid event name.',
      );
    }

    if (
      typeof metadata.aggregateId !== 'string' ||
      metadata.aggregateId.trim().length === 0
    ) {
      throw new Error('NotificationFailedEvent requires a valid aggregate ID.');
    }

    if (
      typeof metadata.eventVersion !== 'number' ||
      !Number.isInteger(metadata.eventVersion) ||
      metadata.eventVersion < 1
    ) {
      throw new Error(
        'NotificationFailedEvent requires a valid event version.',
      );
    }

    if (!payload || typeof payload !== 'object' || Array.isArray(payload)) {
      throw new Error('NotificationFailedEvent requires a valid payload.');
    }

    const publicId = payload.publicId;
    const recipientPublicId = payload.recipientPublicId;
    const type = payload.type;
    const priority = payload.priority;
    const status = payload.status;
    const failureReason = payload.failureReason;
    const failedAt = payload.failedAt;

    // -------------------------------------------------------------------------
    // Required string fields
    // -------------------------------------------------------------------------

    if (typeof publicId !== 'string' || publicId.trim().length === 0) {
      throw new Error('NotificationFailedEvent payload requires publicId.');
    }

    if (
      typeof recipientPublicId !== 'string' ||
      recipientPublicId.trim().length === 0
    ) {
      throw new Error(
        'NotificationFailedEvent payload requires recipientPublicId.',
      );
    }

    if (typeof type !== 'string' || type.trim().length === 0) {
      throw new Error('NotificationFailedEvent payload requires a valid type.');
    }

    if (typeof priority !== 'string' || priority.trim().length === 0) {
      throw new Error(
        'NotificationFailedEvent payload requires a valid priority.',
      );
    }

    if (typeof status !== 'string' || status.trim().length === 0) {
      throw new Error(
        'NotificationFailedEvent payload requires a valid status.',
      );
    }

    if (
      typeof failureReason !== 'string' ||
      failureReason.trim().length === 0
    ) {
      throw new Error(
        'NotificationFailedEvent payload requires a valid failureReason.',
      );
    }

    // -------------------------------------------------------------------------
    // Failed date
    // -------------------------------------------------------------------------

    const restoredFailedAt =
      failedAt instanceof Date
        ? new Date(failedAt.getTime())
        : typeof failedAt === 'string' || typeof failedAt === 'number'
          ? new Date(failedAt)
          : null;

    if (!restoredFailedAt || Number.isNaN(restoredFailedAt.getTime())) {
      throw new Error(
        'NotificationFailedEvent payload requires a valid failedAt date.',
      );
    }

    // -------------------------------------------------------------------------
    // Restore event
    // -------------------------------------------------------------------------

    return new NotificationFailedEvent(
      metadata.aggregateId,
      publicId,
      recipientPublicId,
      type,
      priority,
      status,
      failureReason,
      restoredFailedAt,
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
   * Builds the event-specific payload.
   *
   * Notification aggregate identity remains in DomainEvent.metadata and is
   * therefore not duplicated in the event payload.
   */
  protected getPayload(): Record<string, unknown> {
    return {
      ...this.getBasePayload(),

      publicId: this.publicId,

      recipientPublicId: this.recipientPublicId,

      type: this.type,

      priority: this.priority,

      status: this.status,

      failureReason: this.failureReason,

      failedAt: this.failedAt.toISOString(),
    };
  }
}
