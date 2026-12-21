// -----------------------------------------------------------------------------
// Notification — Delivery Attempt Recorded Domain Event
// -----------------------------------------------------------------------------
//
// Raised by NotificationAggregate. Aggregate identity is the Notification
// internal identity and remains in DomainEvent.metadata.
//
// -----------------------------------------------------------------------------

import type { EventMetadata } from '../../../../foundation/kernel/domain/domain-event';
import { NotificationDomainEvent } from './notification-domain.event';

export class NotificationDeliveryAttemptRecordedEvent extends NotificationDomainEvent {
  public constructor(
    notificationId: string,
    public readonly notificationPublicId: string,
    public readonly deliveryPublicId: string,
    public readonly channel: string,
    public readonly attempts: number,
    public readonly maxAttempts: number,
    attemptedAt: Date,
    correlationId?: string,
    causationId?: string,
    eventVersion = 1,
    eventSchemaVersion = '1.0.0',
    restoredMetadata?: EventMetadata,
  ) {
    super(
      notificationId,
      'Notification',
      'NotificationDeliveryAttemptRecorded',
      correlationId,
      causationId,
      eventVersion,
      eventSchemaVersion,
      restoredMetadata,
    );
    this.attemptedAt = new Date(attemptedAt.getTime());
    Object.freeze(this);
  }

  public readonly attemptedAt: Date;
  public static rehydrate(
    metadata: EventMetadata,
    payload: Record<string, unknown>,
  ): NotificationDeliveryAttemptRecordedEvent {
    if (!metadata || typeof metadata !== 'object') {
      throw new Error(
        'NotificationDeliveryAttemptRecordedEvent rehydration requires metadata.',
      );
    }
    if (
      metadata.aggregateType !== 'Notification' ||
      metadata.eventName !== 'NotificationDeliveryAttemptRecorded' ||
      typeof metadata.aggregateId !== 'string' ||
      metadata.aggregateId.trim().length === 0 ||
      typeof metadata.eventVersion !== 'number' ||
      !Number.isInteger(metadata.eventVersion) ||
      metadata.eventVersion < 1
    ) {
      throw new Error(
        'NotificationDeliveryAttemptRecordedEvent received invalid event metadata.',
      );
    }
    if (!payload || typeof payload !== 'object' || Array.isArray(payload)) {
      throw new Error(
        'NotificationDeliveryAttemptRecordedEvent requires a valid payload.',
      );
    }

    const notificationPublicId = payload.notificationPublicId;
    if (
      typeof notificationPublicId !== 'string' ||
      notificationPublicId.trim().length === 0
    )
      throw new Error(
        'NotificationDeliveryAttemptRecordedEvent payload requires notificationPublicId.',
      );

    const deliveryPublicId = payload.deliveryPublicId;
    if (
      typeof deliveryPublicId !== 'string' ||
      deliveryPublicId.trim().length === 0
    )
      throw new Error(
        'NotificationDeliveryAttemptRecordedEvent payload requires deliveryPublicId.',
      );

    const channel = payload.channel;
    if (typeof channel !== 'string' || channel.trim().length === 0)
      throw new Error(
        'NotificationDeliveryAttemptRecordedEvent payload requires channel.',
      );

    const attempts = payload.attempts;
    if (
      typeof attempts !== 'number' ||
      !Number.isInteger(attempts) ||
      attempts < 1
    )
      throw new Error(
        'NotificationDeliveryAttemptRecordedEvent payload requires valid attempts.',
      );

    const maxAttempts = payload.maxAttempts;
    if (
      typeof maxAttempts !== 'number' ||
      !Number.isInteger(maxAttempts) ||
      maxAttempts < 1
    )
      throw new Error(
        'NotificationDeliveryAttemptRecordedEvent payload requires valid maxAttempts.',
      );

    const attemptedAtValue = payload.attemptedAt;
    const attemptedAt =
      attemptedAtValue instanceof Date
        ? new Date(attemptedAtValue.getTime())
        : typeof attemptedAtValue === 'string' ||
            typeof attemptedAtValue === 'number'
          ? new Date(attemptedAtValue)
          : null;
    if (!attemptedAt || Number.isNaN(attemptedAt.getTime())) {
      throw new Error(
        'NotificationDeliveryAttemptRecordedEvent payload requires a valid attemptedAt date.',
      );
    }
    return new NotificationDeliveryAttemptRecordedEvent(
      metadata.aggregateId,
      notificationPublicId,
      deliveryPublicId,
      channel,
      attempts,
      maxAttempts,
      attemptedAt,
      metadata.correlationId,
      metadata.causationId,
      metadata.eventVersion,
      metadata.eventSchemaVersion,
      metadata,
    );
  }

  protected getPayload(): Record<string, unknown> {
    return {
      ...this.getBasePayload(),
      notificationPublicId: this.notificationPublicId,
      deliveryPublicId: this.deliveryPublicId,
      channel: this.channel,
      attempts: this.attempts,
      maxAttempts: this.maxAttempts,
      attemptedAt: this.attemptedAt.toISOString(),
    };
  }
}
