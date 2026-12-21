// -----------------------------------------------------------------------------
// Notification Delivery — Failed Domain Event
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
// PENDING → FAILED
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
// - eventName     = NotificationDeliveryFailed
//
// The failure reason is included as domain-level failure information.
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
 * Raised when a Notification Delivery fails.
 *
 * Original event metadata is preserved during reconstruction.
 */
export class NotificationDeliveryFailedEvent extends NotificationDomainEvent {
  // ===========================================================================
  // Constructor
  // ===========================================================================

  public constructor(
    notificationId: string,
    public readonly notificationPublicId: string,
    public readonly deliveryPublicId: string,
    public readonly channel: string,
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
      'NotificationDeliveryFailed',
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
   * Reconstructs a NotificationDeliveryFailedEvent from persisted event
   * metadata and payload.
   *
   * Original event metadata is preserved during reconstruction.
   */
  public static rehydrate(
    metadata: EventMetadata,
    payload: Record<string, unknown>,
  ): NotificationDeliveryFailedEvent {
    if (!metadata || typeof metadata !== 'object') {
      throw new Error(
        'NotificationDeliveryFailedEvent rehydration requires metadata.',
      );
    }

    if (metadata.aggregateType !== 'Notification') {
      throw new Error(
        'NotificationDeliveryFailedEvent requires aggregate type Notification.',
      );
    }

    if (metadata.eventName !== 'NotificationDeliveryFailed') {
      throw new Error(
        'NotificationDeliveryFailedEvent received an invalid event name.',
      );
    }

    if (
      typeof metadata.aggregateId !== 'string' ||
      metadata.aggregateId.trim().length === 0
    ) {
      throw new Error(
        'NotificationDeliveryFailedEvent requires a valid aggregate ID.',
      );
    }

    if (
      typeof metadata.eventVersion !== 'number' ||
      !Number.isInteger(metadata.eventVersion) ||
      metadata.eventVersion < 1
    ) {
      throw new Error(
        'NotificationDeliveryFailedEvent requires a valid event version.',
      );
    }

    if (!payload || typeof payload !== 'object' || Array.isArray(payload)) {
      throw new Error(
        'NotificationDeliveryFailedEvent requires a valid payload.',
      );
    }

    const notificationPublicId = payload.notificationPublicId;
    const deliveryPublicId = payload.deliveryPublicId;
    const channel = payload.channel;
    const status = payload.status;
    const failureReason = payload.failureReason;
    const failedAt = payload.failedAt;

    // -------------------------------------------------------------------------
    // Required string fields
    // -------------------------------------------------------------------------

    if (
      typeof notificationPublicId !== 'string' ||
      notificationPublicId.trim().length === 0
    ) {
      throw new Error(
        'NotificationDeliveryFailedEvent payload requires notificationPublicId.',
      );
    }

    if (
      typeof deliveryPublicId !== 'string' ||
      deliveryPublicId.trim().length === 0
    ) {
      throw new Error(
        'NotificationDeliveryFailedEvent payload requires deliveryPublicId.',
      );
    }

    if (typeof channel !== 'string' || channel.trim().length === 0) {
      throw new Error(
        'NotificationDeliveryFailedEvent payload requires a valid channel.',
      );
    }

    if (typeof status !== 'string' || status.trim().length === 0) {
      throw new Error(
        'NotificationDeliveryFailedEvent payload requires a valid status.',
      );
    }

    if (
      typeof failureReason !== 'string' ||
      failureReason.trim().length === 0
    ) {
      throw new Error(
        'NotificationDeliveryFailedEvent payload requires a valid failureReason.',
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
        'NotificationDeliveryFailedEvent payload requires a valid failedAt date.',
      );
    }

    // -------------------------------------------------------------------------
    // Restore event
    // -------------------------------------------------------------------------

    return new NotificationDeliveryFailedEvent(
      metadata.aggregateId,
      notificationPublicId,
      deliveryPublicId,
      channel,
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

      notificationPublicId: this.notificationPublicId,

      deliveryPublicId: this.deliveryPublicId,

      channel: this.channel,

      status: this.status,

      failureReason: this.failureReason,

      failedAt: this.failedAt.toISOString(),
    };
  }
}
