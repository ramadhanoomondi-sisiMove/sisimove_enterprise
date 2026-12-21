// -----------------------------------------------------------------------------
// Notification Delivery — Delivered Domain Event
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
// Transition:
//
// SENT → DELIVERED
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
// - eventName     = NotificationDeliveryDelivered
//
// Event identity:
//
// - notificationPublicId = public identity of the Notification
// - deliveryPublicId     = public identity of the Notification Delivery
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
 * Raised when a Notification Delivery transitions from SENT to DELIVERED.
 *
 * The Notification aggregate remains the aggregate boundary.
 *
 * The delivery is a child of the Notification aggregate and is therefore
 * identified in the event through its public identity.
 *
 * Original event metadata is preserved during reconstruction.
 */
export class NotificationDeliveryDeliveredEvent extends NotificationDomainEvent {
  // ===========================================================================
  // Constructor
  // ===========================================================================

  public constructor(
    /**
     * Internal identity of the Notification aggregate.
     *
     * This is the aggregate identity used by the domain-event infrastructure.
     */
    notificationId: string,

    /**
     * Public identity of the Notification aggregate.
     */
    public readonly notificationPublicId: string,

    /**
     * Public identity of the delivered Notification Delivery.
     */
    public readonly deliveryPublicId: string,

    /**
     * Channel through which the Notification Delivery was delivered.
     */
    public readonly channel: string,

    /**
     * Resulting delivery status.
     *
     * Expected value:
     *
     * DELIVERED
     */
    public readonly status: string,

    /**
     * Timestamp at which delivery was confirmed.
     */
    deliveredAt: Date,

    /**
     * Correlation identifier for the operation that produced this event.
     */
    correlationId?: string,

    /**
     * Causation identifier for the message/command that caused this event.
     */
    causationId?: string,

    eventVersion = 1,
    eventSchemaVersion = '1.0.0',
    restoredMetadata?: EventMetadata,
  ) {
    super(
      notificationId,
      'Notification',
      'NotificationDeliveryDelivered',
      correlationId,
      causationId,
      eventVersion,
      eventSchemaVersion,
      restoredMetadata,
    );

    this.deliveredAt = new Date(deliveredAt.getTime());

    Object.freeze(this);
  }

  // ===========================================================================
  // Properties
  // ===========================================================================

  public readonly deliveredAt: Date;

  // ===========================================================================
  // Rehydration
  // ===========================================================================

  /**
   * Reconstructs a NotificationDeliveryDeliveredEvent from persisted event
   * metadata and payload.
   *
   * Original event metadata is preserved during reconstruction.
   */
  public static rehydrate(
    metadata: EventMetadata,
    payload: Record<string, unknown>,
  ): NotificationDeliveryDeliveredEvent {
    if (!metadata || typeof metadata !== 'object') {
      throw new Error(
        'NotificationDeliveryDeliveredEvent rehydration requires metadata.',
      );
    }

    if (metadata.aggregateType !== 'Notification') {
      throw new Error(
        'NotificationDeliveryDeliveredEvent requires aggregate type Notification.',
      );
    }

    if (metadata.eventName !== 'NotificationDeliveryDelivered') {
      throw new Error(
        'NotificationDeliveryDeliveredEvent received an invalid event name.',
      );
    }

    if (
      typeof metadata.aggregateId !== 'string' ||
      metadata.aggregateId.trim().length === 0
    ) {
      throw new Error(
        'NotificationDeliveryDeliveredEvent requires a valid aggregate ID.',
      );
    }

    if (
      typeof metadata.eventVersion !== 'number' ||
      !Number.isInteger(metadata.eventVersion) ||
      metadata.eventVersion < 1
    ) {
      throw new Error(
        'NotificationDeliveryDeliveredEvent requires a valid event version.',
      );
    }

    if (!payload || typeof payload !== 'object' || Array.isArray(payload)) {
      throw new Error(
        'NotificationDeliveryDeliveredEvent requires a valid payload.',
      );
    }

    const notificationPublicId = payload.notificationPublicId;
    const deliveryPublicId = payload.deliveryPublicId;
    const channel = payload.channel;
    const status = payload.status;
    const deliveredAt = payload.deliveredAt;

    // -------------------------------------------------------------------------
    // Required string fields
    // -------------------------------------------------------------------------

    if (
      typeof notificationPublicId !== 'string' ||
      notificationPublicId.trim().length === 0
    ) {
      throw new Error(
        'NotificationDeliveryDeliveredEvent payload requires notificationPublicId.',
      );
    }

    if (
      typeof deliveryPublicId !== 'string' ||
      deliveryPublicId.trim().length === 0
    ) {
      throw new Error(
        'NotificationDeliveryDeliveredEvent payload requires deliveryPublicId.',
      );
    }

    if (typeof channel !== 'string' || channel.trim().length === 0) {
      throw new Error(
        'NotificationDeliveryDeliveredEvent payload requires a valid channel.',
      );
    }

    if (typeof status !== 'string' || status.trim().length === 0) {
      throw new Error(
        'NotificationDeliveryDeliveredEvent payload requires a valid status.',
      );
    }

    // -------------------------------------------------------------------------
    // Delivered date
    // -------------------------------------------------------------------------

    const restoredDeliveredAt =
      deliveredAt instanceof Date
        ? new Date(deliveredAt.getTime())
        : typeof deliveredAt === 'string' || typeof deliveredAt === 'number'
          ? new Date(deliveredAt)
          : null;

    if (!restoredDeliveredAt || Number.isNaN(restoredDeliveredAt.getTime())) {
      throw new Error(
        'NotificationDeliveryDeliveredEvent payload requires a valid deliveredAt date.',
      );
    }

    // -------------------------------------------------------------------------
    // Restore event
    // -------------------------------------------------------------------------

    return new NotificationDeliveryDeliveredEvent(
      metadata.aggregateId,
      notificationPublicId,
      deliveryPublicId,
      channel,
      status,
      restoredDeliveredAt,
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
   * Builds the event payload.
   *
   * The payload contains only serializable event data.
   */
  protected getPayload(): Record<string, unknown> {
    return {
      ...this.getBasePayload(),

      notificationPublicId: this.notificationPublicId,

      deliveryPublicId: this.deliveryPublicId,

      channel: this.channel,

      status: this.status,

      deliveredAt: this.deliveredAt.toISOString(),
    };
  }
}
