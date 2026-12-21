// -----------------------------------------------------------------------------
// Notification — Created Domain Event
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
// This event represents the creation of a Notification aggregate.
//
// Event identity is rooted in the Notification aggregate:
//
// - aggregateId   = notification internal identity
// - aggregateType = Notification
// - eventName     = NotificationCreated
//
// Public/domain values are serialized to primitives in the event payload.
//
// The aggregate internal identity remains in
// DomainEvent.metadata.aggregateId.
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
 * Raised when a Notification aggregate is created.
 *
 * The event contains the domain state required by consumers without exposing
 * persistence-specific representations.
 *
 * Original event metadata is preserved during reconstruction.
 */
export class NotificationCreatedEvent extends NotificationDomainEvent {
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
    public readonly title: string,
    public readonly body: string,
    public readonly referenceType: string | undefined,
    public readonly referencePublicId: string | undefined,
    public readonly eventType: string | undefined,
    public readonly eventPublicId: string | undefined,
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
      'NotificationCreated',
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
   * Reconstructs a NotificationCreatedEvent from persisted event metadata
   * and payload.
   *
   * Original event metadata is preserved during reconstruction.
   */
  public static rehydrate(
    metadata: EventMetadata,
    payload: Record<string, unknown>,
  ): NotificationCreatedEvent {
    if (!metadata || typeof metadata !== 'object') {
      throw new Error(
        'NotificationCreatedEvent rehydration requires metadata.',
      );
    }

    if (metadata.aggregateType !== 'Notification') {
      throw new Error(
        'NotificationCreatedEvent requires aggregate type Notification.',
      );
    }

    if (metadata.eventName !== 'NotificationCreated') {
      throw new Error(
        'NotificationCreatedEvent received an invalid event name.',
      );
    }

    if (
      typeof metadata.aggregateId !== 'string' ||
      metadata.aggregateId.trim().length === 0
    ) {
      throw new Error(
        'NotificationCreatedEvent requires a valid aggregate ID.',
      );
    }

    if (
      typeof metadata.eventVersion !== 'number' ||
      !Number.isInteger(metadata.eventVersion) ||
      metadata.eventVersion < 1
    ) {
      throw new Error(
        'NotificationCreatedEvent requires a valid event version.',
      );
    }

    if (!payload || typeof payload !== 'object' || Array.isArray(payload)) {
      throw new Error('NotificationCreatedEvent requires a valid payload.');
    }

    const publicId = payload.publicId;
    const recipientPublicId = payload.recipientPublicId;
    const type = payload.type;
    const priority = payload.priority;
    const status = payload.status;
    const title = payload.title;
    const body = payload.body;

    const referenceType = payload.referenceType;
    const referencePublicId = payload.referencePublicId;
    const eventType = payload.eventType;
    const eventPublicId = payload.eventPublicId;

    const createdAt = payload.createdAt;

    // -------------------------------------------------------------------------
    // Required string fields
    // -------------------------------------------------------------------------

    if (typeof publicId !== 'string' || publicId.trim().length === 0) {
      throw new Error('NotificationCreatedEvent payload requires publicId.');
    }

    if (
      typeof recipientPublicId !== 'string' ||
      recipientPublicId.trim().length === 0
    ) {
      throw new Error(
        'NotificationCreatedEvent payload requires recipientPublicId.',
      );
    }

    if (typeof type !== 'string' || type.trim().length === 0) {
      throw new Error(
        'NotificationCreatedEvent payload requires a valid type.',
      );
    }

    if (typeof priority !== 'string' || priority.trim().length === 0) {
      throw new Error(
        'NotificationCreatedEvent payload requires a valid priority.',
      );
    }

    if (typeof status !== 'string' || status.trim().length === 0) {
      throw new Error(
        'NotificationCreatedEvent payload requires a valid status.',
      );
    }

    if (typeof title !== 'string' || title.trim().length === 0) {
      throw new Error(
        'NotificationCreatedEvent payload requires a valid title.',
      );
    }

    if (typeof body !== 'string' || body.trim().length === 0) {
      throw new Error(
        'NotificationCreatedEvent payload requires a valid body.',
      );
    }

    // -------------------------------------------------------------------------
    // Optional string fields
    // -------------------------------------------------------------------------

    const validateOptionalString = (
      value: unknown,
      field: string,
    ): string | undefined => {
      if (value === undefined || value === null) {
        return undefined;
      }

      if (typeof value !== 'string') {
        throw new Error(
          `NotificationCreatedEvent payload field ${field} must be a string.`,
        );
      }

      return value;
    };

    const restoredReferenceType = validateOptionalString(
      referenceType,
      'referenceType',
    );

    const restoredReferencePublicId = validateOptionalString(
      referencePublicId,
      'referencePublicId',
    );

    const restoredEventType = validateOptionalString(eventType, 'eventType');

    const restoredEventPublicId = validateOptionalString(
      eventPublicId,
      'eventPublicId',
    );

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
        'NotificationCreatedEvent payload requires a valid createdAt date.',
      );
    }

    // -------------------------------------------------------------------------
    // Restore event
    // -------------------------------------------------------------------------

    return new NotificationCreatedEvent(
      metadata.aggregateId,
      publicId,
      recipientPublicId,
      type,
      priority,
      status,
      title,
      body,
      restoredReferenceType,
      restoredReferencePublicId,
      restoredEventType,
      restoredEventPublicId,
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
   * Builds the event payload.
   *
   * Value objects have already been converted to primitives before
   * constructing this event.
   *
   * Aggregate identity remains in DomainEvent.metadata and is therefore not
   * duplicated in the event payload.
   */
  protected getPayload(): Record<string, unknown> {
    return {
      ...this.getBasePayload(),

      publicId: this.publicId,

      recipientPublicId: this.recipientPublicId,

      type: this.type,

      priority: this.priority,

      status: this.status,

      title: this.title,

      body: this.body,

      referenceType: this.referenceType,

      referencePublicId: this.referencePublicId,

      eventType: this.eventType,

      eventPublicId: this.eventPublicId,

      createdAt: this.createdAt.toISOString(),
    };
  }
}
