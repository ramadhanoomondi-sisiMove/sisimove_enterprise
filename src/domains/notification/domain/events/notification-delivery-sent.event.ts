// -----------------------------------------------------------------------------
// Notification Delivery — Sent Domain Event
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
// PENDING → SENT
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
// - eventName     = NotificationDeliverySent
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
 * Raised when a Notification Delivery is sent.
 *
 * Original event metadata is preserved during reconstruction.
 */
export class NotificationDeliverySentEvent extends NotificationDomainEvent {
  // ===========================================================================
  // Constructor
  // ===========================================================================

  public constructor(
    notificationId: string,
    public readonly notificationPublicId: string,
    public readonly deliveryPublicId: string,
    public readonly channel: string,
    public readonly status: string,
    public readonly providerReference: string | undefined,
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
      'NotificationDeliverySent',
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
   * Reconstructs a NotificationDeliverySentEvent from persisted event
   * metadata and payload.
   *
   * Original event metadata is preserved during reconstruction.
   */
  public static rehydrate(
    metadata: EventMetadata,
    payload: Record<string, unknown>,
  ): NotificationDeliverySentEvent {
    if (!metadata || typeof metadata !== 'object') {
      throw new Error(
        'NotificationDeliverySentEvent rehydration requires metadata.',
      );
    }

    if (metadata.aggregateType !== 'Notification') {
      throw new Error(
        'NotificationDeliverySentEvent requires aggregate type Notification.',
      );
    }

    if (metadata.eventName !== 'NotificationDeliverySent') {
      throw new Error(
        'NotificationDeliverySentEvent received an invalid event name.',
      );
    }

    if (
      typeof metadata.aggregateId !== 'string' ||
      metadata.aggregateId.trim().length === 0
    ) {
      throw new Error(
        'NotificationDeliverySentEvent requires a valid aggregate ID.',
      );
    }

    if (
      typeof metadata.eventVersion !== 'number' ||
      !Number.isInteger(metadata.eventVersion) ||
      metadata.eventVersion < 1
    ) {
      throw new Error(
        'NotificationDeliverySentEvent requires a valid event version.',
      );
    }

    if (!payload || typeof payload !== 'object' || Array.isArray(payload)) {
      throw new Error(
        'NotificationDeliverySentEvent requires a valid payload.',
      );
    }

    const notificationPublicId = payload.notificationPublicId;
    const deliveryPublicId = payload.deliveryPublicId;
    const channel = payload.channel;
    const status = payload.status;
    const providerReference = payload.providerReference;
    const sentAt = payload.sentAt;

    // -------------------------------------------------------------------------
    // Required string fields
    // -------------------------------------------------------------------------

    if (
      typeof notificationPublicId !== 'string' ||
      notificationPublicId.trim().length === 0
    ) {
      throw new Error(
        'NotificationDeliverySentEvent payload requires notificationPublicId.',
      );
    }

    if (
      typeof deliveryPublicId !== 'string' ||
      deliveryPublicId.trim().length === 0
    ) {
      throw new Error(
        'NotificationDeliverySentEvent payload requires deliveryPublicId.',
      );
    }

    if (typeof channel !== 'string' || channel.trim().length === 0) {
      throw new Error(
        'NotificationDeliverySentEvent payload requires a valid channel.',
      );
    }

    if (typeof status !== 'string' || status.trim().length === 0) {
      throw new Error(
        'NotificationDeliverySentEvent payload requires a valid status.',
      );
    }

    // -------------------------------------------------------------------------
    // Optional provider reference
    // -------------------------------------------------------------------------

    let restoredProviderReference: string | undefined;

    if (providerReference !== undefined && providerReference !== null) {
      if (
        typeof providerReference !== 'string' ||
        providerReference.trim().length === 0
      ) {
        throw new Error(
          'NotificationDeliverySentEvent payload providerReference must be a non-empty string when provided.',
        );
      }

      restoredProviderReference = providerReference;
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
        'NotificationDeliverySentEvent payload requires a valid sentAt date.',
      );
    }

    // -------------------------------------------------------------------------
    // Restore event
    // -------------------------------------------------------------------------

    return new NotificationDeliverySentEvent(
      metadata.aggregateId,
      notificationPublicId,
      deliveryPublicId,
      channel,
      status,
      restoredProviderReference,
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
   * Builds the event payload.
   *
   * providerReference is intentionally treated as opaque metadata. The
   * Notification domain does not interpret provider-specific identifiers.
   */
  protected getPayload(): Record<string, unknown> {
    return {
      ...this.getBasePayload(),

      notificationPublicId: this.notificationPublicId,

      deliveryPublicId: this.deliveryPublicId,

      channel: this.channel,

      status: this.status,

      providerReference: this.providerReference,

      sentAt: this.sentAt.toISOString(),
    };
  }
}
