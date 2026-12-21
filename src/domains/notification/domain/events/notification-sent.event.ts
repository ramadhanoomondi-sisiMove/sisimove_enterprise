// -----------------------------------------------------------------------------
// Notification — Sent Domain Event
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
// This event represents the transition of a Notification from PENDING to SENT.
//
// Event identity is rooted in the Notification aggregate:
//
// - aggregateId   = notification internal identity
// - aggregateType = Notification
// - eventName     = NotificationSent
//
// The event represents Notification-level lifecycle state.
//
// Individual channel delivery state is represented by NotificationDelivery
// domain events and is intentionally not duplicated here.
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
 * Raised when a Notification is marked as SENT.
 *
 * Original event metadata is preserved during reconstruction.
 */
export class NotificationSentEvent extends NotificationDomainEvent {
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
    sentAt: Date,
    correlationId?: string,
    causationId?: string,
    eventVersion = 1,
    eventSchemaVersion = '1.0.0',
    restoredMetadata?: EventMetadata,
  ) {
    super(
      notificationId,
      'Notification',
      'NotificationSent',
      correlationId,
      causationId,
      eventVersion,
      eventSchemaVersion,
      restoredMetadata,
    );

    this.sentAt = new Date(sentAt.getTime());

    Object.freeze(this);
  }

  // ===========================================================================
  // Properties
  // ===========================================================================

  public readonly sentAt: Date;

  // ===========================================================================
  // Rehydration
  // ===========================================================================

  /**
   * Reconstructs a NotificationSentEvent from persisted event metadata
   * and payload.
   *
   * Original event metadata is preserved during reconstruction.
   */
  public static rehydrate(
    metadata: EventMetadata,
    payload: Record<string, unknown>,
  ): NotificationSentEvent {
    if (!metadata || typeof metadata !== 'object') {
      throw new Error('NotificationSentEvent rehydration requires metadata.');
    }

    if (metadata.aggregateType !== 'Notification') {
      throw new Error(
        'NotificationSentEvent requires aggregate type Notification.',
      );
    }

    if (metadata.eventName !== 'NotificationSent') {
      throw new Error('NotificationSentEvent received an invalid event name.');
    }

    if (
      typeof metadata.aggregateId !== 'string' ||
      metadata.aggregateId.trim().length === 0
    ) {
      throw new Error('NotificationSentEvent requires a valid aggregate ID.');
    }

    if (
      typeof metadata.eventVersion !== 'number' ||
      !Number.isInteger(metadata.eventVersion) ||
      metadata.eventVersion < 1
    ) {
      throw new Error('NotificationSentEvent requires a valid event version.');
    }

    if (!payload || typeof payload !== 'object' || Array.isArray(payload)) {
      throw new Error('NotificationSentEvent requires a valid payload.');
    }

    const publicId = payload.publicId;
    const recipientPublicId = payload.recipientPublicId;
    const type = payload.type;
    const priority = payload.priority;
    const status = payload.status;
    const sentAt = payload.sentAt;

    // -------------------------------------------------------------------------
    // Required string fields
    // -------------------------------------------------------------------------

    if (typeof publicId !== 'string' || publicId.trim().length === 0) {
      throw new Error('NotificationSentEvent payload requires publicId.');
    }

    if (
      typeof recipientPublicId !== 'string' ||
      recipientPublicId.trim().length === 0
    ) {
      throw new Error(
        'NotificationSentEvent payload requires recipientPublicId.',
      );
    }

    if (typeof type !== 'string' || type.trim().length === 0) {
      throw new Error('NotificationSentEvent payload requires a valid type.');
    }

    if (typeof priority !== 'string' || priority.trim().length === 0) {
      throw new Error(
        'NotificationSentEvent payload requires a valid priority.',
      );
    }

    if (typeof status !== 'string' || status.trim().length === 0) {
      throw new Error('NotificationSentEvent payload requires a valid status.');
    }

    // -------------------------------------------------------------------------
    // Sent date
    // -------------------------------------------------------------------------

    const restoredSentAt =
      sentAt instanceof Date
        ? new Date(sentAt.getTime())
        : typeof sentAt === 'string' || typeof sentAt === 'number'
          ? new Date(sentAt)
          : null;

    if (!restoredSentAt || Number.isNaN(restoredSentAt.getTime())) {
      throw new Error(
        'NotificationSentEvent payload requires a valid sentAt date.',
      );
    }

    // -------------------------------------------------------------------------
    // Restore event
    // -------------------------------------------------------------------------

    return new NotificationSentEvent(
      metadata.aggregateId,
      publicId,
      recipientPublicId,
      type,
      priority,
      status,
      restoredSentAt,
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
   * Notification aggregate identity remains in DomainEvent.metadata.
   */
  protected getPayload(): Record<string, unknown> {
    return {
      ...this.getBasePayload(),

      publicId: this.publicId,

      recipientPublicId: this.recipientPublicId,

      type: this.type,

      priority: this.priority,

      status: this.status,

      sentAt: this.sentAt.toISOString(),
    };
  }
}
