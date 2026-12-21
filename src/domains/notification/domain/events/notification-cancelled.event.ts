// -----------------------------------------------------------------------------
// Notification — Cancelled Domain Event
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
// CANCELLED.
//
// Event identity is rooted in the Notification aggregate:
//
// - aggregateId   = notification internal identity
// - aggregateType = Notification
// - eventName     = NotificationCancelled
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
 * Raised when a Notification is cancelled.
 *
 * Original event metadata is preserved during reconstruction.
 */
export class NotificationCancelledEvent extends NotificationDomainEvent {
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
    cancelledAt: Date,
    correlationId?: string,
    causationId?: string,
    eventVersion = 1,
    eventSchemaVersion = '1.0.0',
    restoredMetadata?: EventMetadata,
  ) {
    super(
      notificationId,
      'Notification',
      'NotificationCancelled',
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
   * Reconstructs a NotificationCancelledEvent from persisted event metadata
   * and payload.
   *
   * Original event metadata is preserved during reconstruction.
   */
  public static rehydrate(
    metadata: EventMetadata,
    payload: Record<string, unknown>,
  ): NotificationCancelledEvent {
    if (!metadata || typeof metadata !== 'object') {
      throw new Error(
        'NotificationCancelledEvent rehydration requires metadata.',
      );
    }

    if (metadata.aggregateType !== 'Notification') {
      throw new Error(
        'NotificationCancelledEvent requires aggregate type Notification.',
      );
    }

    if (metadata.eventName !== 'NotificationCancelled') {
      throw new Error(
        'NotificationCancelledEvent received an invalid event name.',
      );
    }

    if (
      typeof metadata.aggregateId !== 'string' ||
      metadata.aggregateId.trim().length === 0
    ) {
      throw new Error(
        'NotificationCancelledEvent requires a valid aggregate ID.',
      );
    }

    if (
      typeof metadata.eventVersion !== 'number' ||
      !Number.isInteger(metadata.eventVersion) ||
      metadata.eventVersion < 1
    ) {
      throw new Error(
        'NotificationCancelledEvent requires a valid event version.',
      );
    }

    if (!payload || typeof payload !== 'object' || Array.isArray(payload)) {
      throw new Error('NotificationCancelledEvent requires a valid payload.');
    }

    const publicId = payload.publicId;
    const recipientPublicId = payload.recipientPublicId;
    const type = payload.type;
    const priority = payload.priority;
    const status = payload.status;
    const cancelledAt = payload.cancelledAt;

    if (typeof publicId !== 'string' || publicId.trim().length === 0) {
      throw new Error('NotificationCancelledEvent payload requires publicId.');
    }

    if (
      typeof recipientPublicId !== 'string' ||
      recipientPublicId.trim().length === 0
    ) {
      throw new Error(
        'NotificationCancelledEvent payload requires recipientPublicId.',
      );
    }

    if (typeof type !== 'string' || type.trim().length === 0) {
      throw new Error(
        'NotificationCancelledEvent payload requires a valid type.',
      );
    }

    if (typeof priority !== 'string' || priority.trim().length === 0) {
      throw new Error(
        'NotificationCancelledEvent payload requires a valid priority.',
      );
    }

    if (typeof status !== 'string' || status.trim().length === 0) {
      throw new Error(
        'NotificationCancelledEvent payload requires a valid status.',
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
        'NotificationCancelledEvent payload requires a valid cancelledAt date.',
      );
    }

    return new NotificationCancelledEvent(
      metadata.aggregateId,
      publicId,
      recipientPublicId,
      type,
      priority,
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

      cancelledAt: this.cancelledAt.toISOString(),
    };
  }
}
