// -----------------------------------------------------------------------------
// Notification — Delivery Retry Scheduled Domain Event
// -----------------------------------------------------------------------------
//
// Raised by NotificationAggregate. Aggregate identity is the Notification
// internal identity and remains in DomainEvent.metadata.
//
// -----------------------------------------------------------------------------

import type { EventMetadata } from '../../../../foundation/kernel/domain/domain-event';
import { NotificationDomainEvent } from './notification-domain.event';

export class NotificationDeliveryRetryScheduledEvent extends NotificationDomainEvent {
  public constructor(
    notificationId: string,
    public readonly notificationPublicId: string,
    public readonly deliveryPublicId: string,
    public readonly channel: string,
    public readonly attempts: number,
    public readonly maxAttempts: number,
    public readonly failureReason: string,
    public readonly failureCode: string | undefined,
    nextAttemptAt: Date,
    failedAttemptAt: Date,
    correlationId?: string,
    causationId?: string,
    eventVersion = 1,
    eventSchemaVersion = '1.0.0',
    restoredMetadata?: EventMetadata,
  ) {
    super(
      notificationId,
      'Notification',
      'NotificationDeliveryRetryScheduled',
      correlationId,
      causationId,
      eventVersion,
      eventSchemaVersion,
      restoredMetadata,
    );
    this.nextAttemptAt = new Date(nextAttemptAt.getTime());
    this.failedAttemptAt = new Date(failedAttemptAt.getTime());
    Object.freeze(this);
  }

  public readonly nextAttemptAt: Date;
  public readonly failedAttemptAt: Date;
  public static rehydrate(
    metadata: EventMetadata,
    payload: Record<string, unknown>,
  ): NotificationDeliveryRetryScheduledEvent {
    if (!metadata || typeof metadata !== 'object') {
      throw new Error(
        'NotificationDeliveryRetryScheduledEvent rehydration requires metadata.',
      );
    }
    if (
      metadata.aggregateType !== 'Notification' ||
      metadata.eventName !== 'NotificationDeliveryRetryScheduled' ||
      typeof metadata.aggregateId !== 'string' ||
      metadata.aggregateId.trim().length === 0 ||
      typeof metadata.eventVersion !== 'number' ||
      !Number.isInteger(metadata.eventVersion) ||
      metadata.eventVersion < 1
    ) {
      throw new Error(
        'NotificationDeliveryRetryScheduledEvent received invalid event metadata.',
      );
    }
    if (!payload || typeof payload !== 'object' || Array.isArray(payload)) {
      throw new Error(
        'NotificationDeliveryRetryScheduledEvent requires a valid payload.',
      );
    }

    const notificationPublicId = payload.notificationPublicId;
    if (
      typeof notificationPublicId !== 'string' ||
      notificationPublicId.trim().length === 0
    )
      throw new Error(
        'NotificationDeliveryRetryScheduledEvent payload requires notificationPublicId.',
      );

    const deliveryPublicId = payload.deliveryPublicId;
    if (
      typeof deliveryPublicId !== 'string' ||
      deliveryPublicId.trim().length === 0
    )
      throw new Error(
        'NotificationDeliveryRetryScheduledEvent payload requires deliveryPublicId.',
      );

    const channel = payload.channel;
    if (typeof channel !== 'string' || channel.trim().length === 0)
      throw new Error(
        'NotificationDeliveryRetryScheduledEvent payload requires channel.',
      );

    const attempts = payload.attempts;
    if (
      typeof attempts !== 'number' ||
      !Number.isInteger(attempts) ||
      attempts < 1
    )
      throw new Error(
        'NotificationDeliveryRetryScheduledEvent payload requires valid attempts.',
      );

    const maxAttempts = payload.maxAttempts;
    if (
      typeof maxAttempts !== 'number' ||
      !Number.isInteger(maxAttempts) ||
      maxAttempts < 1
    )
      throw new Error(
        'NotificationDeliveryRetryScheduledEvent payload requires valid maxAttempts.',
      );

    const failureReason = payload.failureReason;
    if (typeof failureReason !== 'string' || failureReason.trim().length === 0)
      throw new Error(
        'NotificationDeliveryRetryScheduledEvent payload requires failureReason.',
      );

    const failureCodeValue = payload.failureCode;
    if (
      failureCodeValue !== undefined &&
      failureCodeValue !== null &&
      typeof failureCodeValue !== 'string'
    )
      throw new Error(
        'NotificationDeliveryRetryScheduledEvent payload failureCode must be a string.',
      );
    const failureCode =
      typeof failureCodeValue === 'string' ? failureCodeValue : undefined;

    const nextAttemptAtValue = payload.nextAttemptAt;
    const nextAttemptAt =
      nextAttemptAtValue instanceof Date
        ? new Date(nextAttemptAtValue.getTime())
        : typeof nextAttemptAtValue === 'string' ||
            typeof nextAttemptAtValue === 'number'
          ? new Date(nextAttemptAtValue)
          : null;
    if (!nextAttemptAt || Number.isNaN(nextAttemptAt.getTime())) {
      throw new Error(
        'NotificationDeliveryRetryScheduledEvent payload requires a valid nextAttemptAt date.',
      );
    }

    const failedAttemptAtValue = payload.failedAttemptAt;
    const failedAttemptAt =
      failedAttemptAtValue instanceof Date
        ? new Date(failedAttemptAtValue.getTime())
        : typeof failedAttemptAtValue === 'string' ||
            typeof failedAttemptAtValue === 'number'
          ? new Date(failedAttemptAtValue)
          : null;
    if (!failedAttemptAt || Number.isNaN(failedAttemptAt.getTime())) {
      throw new Error(
        'NotificationDeliveryRetryScheduledEvent payload requires a valid failedAttemptAt date.',
      );
    }
    return new NotificationDeliveryRetryScheduledEvent(
      metadata.aggregateId,
      notificationPublicId,
      deliveryPublicId,
      channel,
      attempts,
      maxAttempts,
      failureReason,
      failureCode,
      nextAttemptAt,
      failedAttemptAt,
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
      failureReason: this.failureReason,
      failureCode: this.failureCode,
      nextAttemptAt: this.nextAttemptAt.toISOString(),
      failedAttemptAt: this.failedAttemptAt.toISOString(),
    };
  }
}
