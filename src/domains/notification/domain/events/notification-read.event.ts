// -----------------------------------------------------------------------------
// Notification — Read Domain Event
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
// This event represents the transition of a Notification from SENT to READ.
//
// Event identity is rooted in the Notification aggregate:
//
// - aggregateId   = notification internal identity
// - aggregateType = Notification
// - eventName     = NotificationRead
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
 * Raised when a Notification is marked as READ.
 *
 * Original event metadata is preserved during reconstruction.
 */
export class NotificationReadEvent extends NotificationDomainEvent {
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
    readAt: Date,
    correlationId?: string,
    causationId?: string,
    eventVersion = 1,
    eventSchemaVersion = '1.0.0',
    restoredMetadata?: EventMetadata,
  ) {
    super(
      notificationId,
      'Notification',
      'NotificationRead',
      correlationId,
      causationId,
      eventVersion,
      eventSchemaVersion,
      restoredMetadata,
    );

    this.readAt = new Date(readAt.getTime());

    Object.freeze(this);
  }

  // ===========================================================================
  // Properties
  // ===========================================================================

  public readonly readAt: Date;

  // ===========================================================================
  // Rehydration
  // ===========================================================================

  /**
   * Reconstructs a NotificationReadEvent from persisted event metadata
   * and payload.
   *
   * Original event metadata is preserved during reconstruction.
   */
  public static rehydrate(
    metadata: EventMetadata,
    payload: Record<string, unknown>,
  ): NotificationReadEvent {
    if (!metadata || typeof metadata !== 'object') {
      throw new Error('NotificationReadEvent rehydration requires metadata.');
    }

    if (metadata.aggregateType !== 'Notification') {
      throw new Error(
        'NotificationReadEvent requires aggregate type Notification.',
      );
    }

    if (metadata.eventName !== 'NotificationRead') {
      throw new Error('NotificationReadEvent received an invalid event name.');
    }

    if (
      typeof metadata.aggregateId !== 'string' ||
      metadata.aggregateId.trim().length === 0
    ) {
      throw new Error('NotificationReadEvent requires a valid aggregate ID.');
    }

    if (
      typeof metadata.eventVersion !== 'number' ||
      !Number.isInteger(metadata.eventVersion) ||
      metadata.eventVersion < 1
    ) {
      throw new Error('NotificationReadEvent requires a valid event version.');
    }

    if (!payload || typeof payload !== 'object' || Array.isArray(payload)) {
      throw new Error('NotificationReadEvent requires a valid payload.');
    }

    const publicId = payload.publicId;
    const recipientPublicId = payload.recipientPublicId;
    const type = payload.type;
    const priority = payload.priority;
    const status = payload.status;
    const readAt = payload.readAt;

    // -------------------------------------------------------------------------
    // Required string fields
    // -------------------------------------------------------------------------

    if (typeof publicId !== 'string' || publicId.trim().length === 0) {
      throw new Error('NotificationReadEvent payload requires publicId.');
    }

    if (
      typeof recipientPublicId !== 'string' ||
      recipientPublicId.trim().length === 0
    ) {
      throw new Error(
        'NotificationReadEvent payload requires recipientPublicId.',
      );
    }

    if (typeof type !== 'string' || type.trim().length === 0) {
      throw new Error('NotificationReadEvent payload requires a valid type.');
    }

    if (typeof priority !== 'string' || priority.trim().length === 0) {
      throw new Error(
        'NotificationReadEvent payload requires a valid priority.',
      );
    }

    if (typeof status !== 'string' || status.trim().length === 0) {
      throw new Error('NotificationReadEvent payload requires a valid status.');
    }

    // -------------------------------------------------------------------------
    // Read date
    // -------------------------------------------------------------------------

    const restoredReadAt =
      readAt instanceof Date
        ? new Date(readAt.getTime())
        : typeof readAt === 'string' || typeof readAt === 'number'
          ? new Date(readAt)
          : null;

    if (!restoredReadAt || Number.isNaN(restoredReadAt.getTime())) {
      throw new Error(
        'NotificationReadEvent payload requires a valid readAt date.',
      );
    }

    // -------------------------------------------------------------------------
    // Restore event
    // -------------------------------------------------------------------------

    return new NotificationReadEvent(
      metadata.aggregateId,
      publicId,
      recipientPublicId,
      type,
      priority,
      status,
      restoredReadAt,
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

      readAt: this.readAt.toISOString(),
    };
  }
}
