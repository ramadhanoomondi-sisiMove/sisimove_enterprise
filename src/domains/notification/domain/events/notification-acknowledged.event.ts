// -----------------------------------------------------------------------------
// Notification — Acknowledged Domain Event
// -----------------------------------------------------------------------------
//
// Raised by NotificationAggregate. Aggregate identity is the Notification
// internal identity and remains in DomainEvent.metadata.
//
// -----------------------------------------------------------------------------

import type { EventMetadata } from '../../../../foundation/kernel/domain/domain-event';
import { NotificationDomainEvent } from './notification-domain.event';

export class NotificationAcknowledgedEvent extends NotificationDomainEvent {
  public constructor(
    notificationId: string,
    public readonly publicId: string,
    public readonly recipientPublicId: string,
    public readonly acknowledgedByPublicId: string,
    acknowledgedAt: Date,
    correlationId?: string,
    causationId?: string,
    eventVersion = 1,
    eventSchemaVersion = '1.0.0',
    restoredMetadata?: EventMetadata,
  ) {
    super(
      notificationId,
      'Notification',
      'NotificationAcknowledged',
      correlationId,
      causationId,
      eventVersion,
      eventSchemaVersion,
      restoredMetadata,
    );
    this.acknowledgedAt = new Date(acknowledgedAt.getTime());
    Object.freeze(this);
  }

  public readonly acknowledgedAt: Date;
  public static rehydrate(
    metadata: EventMetadata,
    payload: Record<string, unknown>,
  ): NotificationAcknowledgedEvent {
    if (!metadata || typeof metadata !== 'object') {
      throw new Error(
        'NotificationAcknowledgedEvent rehydration requires metadata.',
      );
    }
    if (
      metadata.aggregateType !== 'Notification' ||
      metadata.eventName !== 'NotificationAcknowledged' ||
      typeof metadata.aggregateId !== 'string' ||
      metadata.aggregateId.trim().length === 0 ||
      typeof metadata.eventVersion !== 'number' ||
      !Number.isInteger(metadata.eventVersion) ||
      metadata.eventVersion < 1
    ) {
      throw new Error(
        'NotificationAcknowledgedEvent received invalid event metadata.',
      );
    }
    if (!payload || typeof payload !== 'object' || Array.isArray(payload)) {
      throw new Error(
        'NotificationAcknowledgedEvent requires a valid payload.',
      );
    }

    const publicId = payload.publicId;
    if (typeof publicId !== 'string' || publicId.trim().length === 0)
      throw new Error(
        'NotificationAcknowledgedEvent payload requires publicId.',
      );

    const recipientPublicId = payload.recipientPublicId;
    if (
      typeof recipientPublicId !== 'string' ||
      recipientPublicId.trim().length === 0
    )
      throw new Error(
        'NotificationAcknowledgedEvent payload requires recipientPublicId.',
      );

    const acknowledgedByPublicId = payload.acknowledgedByPublicId;
    if (
      typeof acknowledgedByPublicId !== 'string' ||
      acknowledgedByPublicId.trim().length === 0
    )
      throw new Error(
        'NotificationAcknowledgedEvent payload requires acknowledgedByPublicId.',
      );

    const acknowledgedAtValue = payload.acknowledgedAt;
    const acknowledgedAt =
      acknowledgedAtValue instanceof Date
        ? new Date(acknowledgedAtValue.getTime())
        : typeof acknowledgedAtValue === 'string' ||
            typeof acknowledgedAtValue === 'number'
          ? new Date(acknowledgedAtValue)
          : null;
    if (!acknowledgedAt || Number.isNaN(acknowledgedAt.getTime())) {
      throw new Error(
        'NotificationAcknowledgedEvent payload requires a valid acknowledgedAt date.',
      );
    }
    return new NotificationAcknowledgedEvent(
      metadata.aggregateId,
      publicId,
      recipientPublicId,
      acknowledgedByPublicId,
      acknowledgedAt,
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
      publicId: this.publicId,
      recipientPublicId: this.recipientPublicId,
      acknowledgedByPublicId: this.acknowledgedByPublicId,
      acknowledgedAt: this.acknowledgedAt.toISOString(),
    };
  }
}
