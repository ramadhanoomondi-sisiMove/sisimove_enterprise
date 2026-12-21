// -----------------------------------------------------------------------------
// Notification Delivery — Created Domain Event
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
// Aggregate:
//
// NotificationAggregate
// ├── NotificationEntity
// └── NotificationDeliveryEntity[]
//
// This event represents the creation of a Notification Delivery child entity.
//
// The event remains rooted in the Notification aggregate. The delivery public
// identity is included in the payload because it identifies the affected child
// entity.
//
// Aggregate identity:
//
// - aggregateId   = Notification internal identity
// - aggregateType = Notification
// - eventName     = NotificationDeliveryCreated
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
 * Raised when a Notification Delivery is created.
 *
 * The delivery belongs to a NotificationAggregate and is therefore not an
 * independent aggregate root.
 *
 * Original event metadata is preserved during reconstruction.
 */
export class NotificationDeliveryCreatedEvent extends NotificationDomainEvent {
  // ===========================================================================
  // Constructor
  // ===========================================================================

  public constructor(
    notificationId: string,
    public readonly notificationPublicId: string,
    public readonly deliveryPublicId: string,
    public readonly channel: string,
    public readonly status: string,
    createdAt: Date,
    correlationId?: string,
    causationId?: string,
    eventVersion = 1,
    eventSchemaVersion = '1.0.0',
    restoredMetadata?: EventMetadata,
  ) {
    super(
      notificationId,
      'Notification',
      'NotificationDeliveryCreated',
      correlationId,
      causationId,
      eventVersion,
      eventSchemaVersion,
      restoredMetadata,
    );

    this.createdAt = new Date(createdAt.getTime());

    Object.freeze(this);
  }

  // ===========================================================================
  // Properties
  // ===========================================================================

  public readonly createdAt: Date;

  // ===========================================================================
  // Rehydration
  // ===========================================================================

  /**
   * Reconstructs a NotificationDeliveryCreatedEvent from persisted event
   * metadata and payload.
   *
   * Original event metadata is preserved during reconstruction.
   */
  public static rehydrate(
    metadata: EventMetadata,
    payload: Record<string, unknown>,
  ): NotificationDeliveryCreatedEvent {
    if (!metadata || typeof metadata !== 'object') {
      throw new Error(
        'NotificationDeliveryCreatedEvent rehydration requires metadata.',
      );
    }

    if (metadata.aggregateType !== 'Notification') {
      throw new Error(
        'NotificationDeliveryCreatedEvent requires aggregate type Notification.',
      );
    }

    if (metadata.eventName !== 'NotificationDeliveryCreated') {
      throw new Error(
        'NotificationDeliveryCreatedEvent received an invalid event name.',
      );
    }

    if (
      typeof metadata.aggregateId !== 'string' ||
      metadata.aggregateId.trim().length === 0
    ) {
      throw new Error(
        'NotificationDeliveryCreatedEvent requires a valid aggregate ID.',
      );
    }

    if (
      typeof metadata.eventVersion !== 'number' ||
      !Number.isInteger(metadata.eventVersion) ||
      metadata.eventVersion < 1
    ) {
      throw new Error(
        'NotificationDeliveryCreatedEvent requires a valid event version.',
      );
    }

    if (!payload || typeof payload !== 'object' || Array.isArray(payload)) {
      throw new Error(
        'NotificationDeliveryCreatedEvent requires a valid payload.',
      );
    }

    const notificationPublicId = payload.notificationPublicId;
    const deliveryPublicId = payload.deliveryPublicId;
    const channel = payload.channel;
    const status = payload.status;
    const createdAt = payload.createdAt;

    // -------------------------------------------------------------------------
    // Required string fields
    // -------------------------------------------------------------------------

    if (
      typeof notificationPublicId !== 'string' ||
      notificationPublicId.trim().length === 0
    ) {
      throw new Error(
        'NotificationDeliveryCreatedEvent payload requires notificationPublicId.',
      );
    }

    if (
      typeof deliveryPublicId !== 'string' ||
      deliveryPublicId.trim().length === 0
    ) {
      throw new Error(
        'NotificationDeliveryCreatedEvent payload requires deliveryPublicId.',
      );
    }

    if (typeof channel !== 'string' || channel.trim().length === 0) {
      throw new Error(
        'NotificationDeliveryCreatedEvent payload requires a valid channel.',
      );
    }

    if (typeof status !== 'string' || status.trim().length === 0) {
      throw new Error(
        'NotificationDeliveryCreatedEvent payload requires a valid status.',
      );
    }

    // -------------------------------------------------------------------------
    // Created date
    // -------------------------------------------------------------------------

    const restoredCreatedAt =
      createdAt instanceof Date
        ? new Date(createdAt.getTime())
        : typeof createdAt === 'string' || typeof createdAt === 'number'
          ? new Date(createdAt)
          : null;

    if (!restoredCreatedAt || Number.isNaN(restoredCreatedAt.getTime())) {
      throw new Error(
        'NotificationDeliveryCreatedEvent payload requires a valid createdAt date.',
      );
    }

    // -------------------------------------------------------------------------
    // Restore event
    // -------------------------------------------------------------------------

    return new NotificationDeliveryCreatedEvent(
      metadata.aggregateId,
      notificationPublicId,
      deliveryPublicId,
      channel,
      status,
      restoredCreatedAt,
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
   * The Notification aggregate identity remains in metadata.aggregateId.
   *
   * Public identifiers are included because consumers may need to identify
   * the Notification and affected delivery without accessing internal IDs.
   */
  protected getPayload(): Record<string, unknown> {
    return {
      ...this.getBasePayload(),

      notificationPublicId: this.notificationPublicId,

      deliveryPublicId: this.deliveryPublicId,

      channel: this.channel,

      status: this.status,

      createdAt: this.createdAt.toISOString(),
    };
  }
}
