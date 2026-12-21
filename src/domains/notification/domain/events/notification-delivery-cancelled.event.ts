// -----------------------------------------------------------------------------
// Notification Delivery — Cancelled Domain Event
// -----------------------------------------------------------------------------
//
// Raised by:
//
// NotificationAggregate
//
// Child entity:
//
// NotificationDeliveryEntity
//
// This event represents the transition:
//
// PENDING → CANCELLED
//
// Aggregate:
//
// NotificationAggregate
// ├── NotificationEntity
// └── NotificationDeliveryEntity[]
//
// Aggregate identity:
//
// - aggregateId   = Notification internal identity
// - aggregateType = Notification
// - eventName     = NotificationDeliveryCancelled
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
 * Raised when a Notification Delivery is cancelled.
 *
 * Original event metadata is preserved during reconstruction.
 */
export class NotificationDeliveryCancelledEvent extends NotificationDomainEvent {
  // ===========================================================================
  // Constructor
  // ===========================================================================

  public constructor(
    notificationId: string,
    public readonly notificationPublicId: string,
    public readonly deliveryPublicId: string,
    public readonly channel: string,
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
      'NotificationDeliveryCancelled',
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
   * Reconstructs a NotificationDeliveryCancelledEvent from persisted event
   * metadata and payload.
   *
   * Original event metadata is preserved during reconstruction.
   */
  public static rehydrate(
    metadata: EventMetadata,
    payload: Record<string, unknown>,
  ): NotificationDeliveryCancelledEvent {
    if (!metadata || typeof metadata !== 'object') {
      throw new Error(
        'NotificationDeliveryCancelledEvent rehydration requires metadata.',
      );
    }

    if (metadata.aggregateType !== 'Notification') {
      throw new Error(
        'NotificationDeliveryCancelledEvent requires aggregate type Notification.',
      );
    }

    if (metadata.eventName !== 'NotificationDeliveryCancelled') {
      throw new Error(
        'NotificationDeliveryCancelledEvent received an invalid event name.',
      );
    }

    if (
      typeof metadata.aggregateId !== 'string' ||
      metadata.aggregateId.trim().length === 0
    ) {
      throw new Error(
        'NotificationDeliveryCancelledEvent requires a valid aggregate ID.',
      );
    }

    if (
      typeof metadata.eventVersion !== 'number' ||
      !Number.isInteger(metadata.eventVersion) ||
      metadata.eventVersion < 1
    ) {
      throw new Error(
        'NotificationDeliveryCancelledEvent requires a valid event version.',
      );
    }

    if (!payload || typeof payload !== 'object' || Array.isArray(payload)) {
      throw new Error(
        'NotificationDeliveryCancelledEvent requires a valid payload.',
      );
    }

    const notificationPublicId = payload.notificationPublicId;
    const deliveryPublicId = payload.deliveryPublicId;
    const channel = payload.channel;
    const status = payload.status;
    const cancelledAt = payload.cancelledAt;

    // -------------------------------------------------------------------------
    // Required string fields
    // -------------------------------------------------------------------------

    if (
      typeof notificationPublicId !== 'string' ||
      notificationPublicId.trim().length === 0
    ) {
      throw new Error(
        'NotificationDeliveryCancelledEvent payload requires notificationPublicId.',
      );
    }

    if (
      typeof deliveryPublicId !== 'string' ||
      deliveryPublicId.trim().length === 0
    ) {
      throw new Error(
        'NotificationDeliveryCancelledEvent payload requires deliveryPublicId.',
      );
    }

    if (typeof channel !== 'string' || channel.trim().length === 0) {
      throw new Error(
        'NotificationDeliveryCancelledEvent payload requires a valid channel.',
      );
    }

    if (typeof status !== 'string' || status.trim().length === 0) {
      throw new Error(
        'NotificationDeliveryCancelledEvent payload requires a valid status.',
      );
    }

    // -------------------------------------------------------------------------
    // Cancelled date
    // -------------------------------------------------------------------------

    const restoredCancelledAt =
      cancelledAt instanceof Date
        ? new Date(cancelledAt.getTime())
        : typeof cancelledAt === 'string' || typeof cancelledAt === 'number'
          ? new Date(cancelledAt)
          : null;

    if (!restoredCancelledAt || Number.isNaN(restoredCancelledAt.getTime())) {
      throw new Error(
        'NotificationDeliveryCancelledEvent payload requires a valid cancelledAt date.',
      );
    }

    // -------------------------------------------------------------------------
    // Restore event
    // -------------------------------------------------------------------------

    return new NotificationDeliveryCancelledEvent(
      metadata.aggregateId,
      notificationPublicId,
      deliveryPublicId,
      channel,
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
   * Builds the event-specific payload.
   *
   * Notification aggregate identity remains in DomainEvent.metadata and is
   * therefore not duplicated in the event payload.
   */
  protected getPayload(): Record<string, unknown> {
    return {
      ...this.getBasePayload(),

      notificationPublicId: this.notificationPublicId,

      deliveryPublicId: this.deliveryPublicId,

      channel: this.channel,

      status: this.status,

      cancelledAt: this.cancelledAt.toISOString(),
    };
  }
}
