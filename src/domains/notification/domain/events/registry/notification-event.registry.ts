// -----------------------------------------------------------------------------
// Notification Domain — Event Registry
// -----------------------------------------------------------------------------
//
// Central registry responsible for rehydrating Notification domain events.
//
// Registered event families:
// 1. Notification
// 2. Notification Delivery
// 3. Notification Preference
//
// Aggregate roots:
// 1. Notification
// 2. NotificationPreference
//
// Responsibilities:
// - Register supported Notification domain events.
// - Resolve event rehydrators using event name and version.
// - Validate aggregate type before rehydration.
// - Rehydrate events using their static rehydrate() methods.
// - Preserve original event metadata.
// - Reject unsupported event names, aggregate types and versions.
//
// -----------------------------------------------------------------------------

// -----------------------------------------------------------------------------
// Foundation
// -----------------------------------------------------------------------------

import type {
  DomainEvent,
  EventMetadata,
} from '../../../../../foundation/kernel/domain/domain-event';

import type { EventRehydrator } from '../../../../../foundation/events/event-rehydrator.interface';

// -----------------------------------------------------------------------------
// Notification Domain Events
// -----------------------------------------------------------------------------

import {
  // Notification
  NotificationCreatedEvent,
  NotificationSentEvent,
  NotificationReadEvent,
  NotificationFailedEvent,
  NotificationCancelledEvent,
  NotificationAcknowledgedEvent,

  // Notification Delivery
  NotificationDeliveryCreatedEvent,
  NotificationDeliverySentEvent,
  NotificationDeliveryDeliveredEvent,
  NotificationDeliveryFailedEvent,
  NotificationDeliveryCancelledEvent,
  NotificationDeliveryAttemptRecordedEvent,
  NotificationDeliveryRetryScheduledEvent,

  // Notification Preference
  NotificationPreferenceCreatedEvent,
  NotificationPreferenceUpdatedEvent,
} from '..';

// =============================================================================
// Event Rehydrator
// =============================================================================

type NotificationEventRehydrator = (
  metadata: EventMetadata,
  payload: Record<string, unknown>,
) => DomainEvent;

// =============================================================================
// Notification Event Definition
// =============================================================================

interface NotificationEventDefinition {
  readonly aggregateType: 'Notification' | 'NotificationPreference';
  readonly rehydrate: NotificationEventRehydrator;
}

// =============================================================================
// Notification Event Registry
// =============================================================================

export class NotificationEventRegistry implements EventRehydrator {
  // ===========================================================================
  // Registered Event Rehydrators
  // ===========================================================================

  private readonly rehydrators = new Map<string, NotificationEventDefinition>([
    // =========================================================================
    // Notification
    // =========================================================================

    [
      'NotificationCreated:1',
      {
        aggregateType: 'Notification',
        rehydrate: (metadata, payload) =>
          NotificationCreatedEvent.rehydrate(metadata, payload),
      },
    ],

    [
      'NotificationSent:1',
      {
        aggregateType: 'Notification',
        rehydrate: (metadata, payload) =>
          NotificationSentEvent.rehydrate(metadata, payload),
      },
    ],

    [
      'NotificationRead:1',
      {
        aggregateType: 'Notification',
        rehydrate: (metadata, payload) =>
          NotificationReadEvent.rehydrate(metadata, payload),
      },
    ],

    [
      'NotificationFailed:1',
      {
        aggregateType: 'Notification',
        rehydrate: (metadata, payload) =>
          NotificationFailedEvent.rehydrate(metadata, payload),
      },
    ],

    [
      'NotificationCancelled:1',
      {
        aggregateType: 'Notification',
        rehydrate: (metadata, payload) =>
          NotificationCancelledEvent.rehydrate(metadata, payload),
      },
    ],

    [
      'NotificationAcknowledged:1',
      {
        aggregateType: 'Notification',
        rehydrate: (metadata, payload) =>
          NotificationAcknowledgedEvent.rehydrate(metadata, payload),
      },
    ],

    // =========================================================================
    // Notification Delivery
    // =========================================================================

    [
      'NotificationDeliveryCreated:1',
      {
        aggregateType: 'Notification',
        rehydrate: (metadata, payload) =>
          NotificationDeliveryCreatedEvent.rehydrate(metadata, payload),
      },
    ],

    [
      'NotificationDeliverySent:1',
      {
        aggregateType: 'Notification',
        rehydrate: (metadata, payload) =>
          NotificationDeliverySentEvent.rehydrate(metadata, payload),
      },
    ],

    [
      'NotificationDeliveryDelivered:1',
      {
        aggregateType: 'Notification',
        rehydrate: (metadata, payload) =>
          NotificationDeliveryDeliveredEvent.rehydrate(metadata, payload),
      },
    ],

    [
      'NotificationDeliveryFailed:1',
      {
        aggregateType: 'Notification',
        rehydrate: (metadata, payload) =>
          NotificationDeliveryFailedEvent.rehydrate(metadata, payload),
      },
    ],

    [
      'NotificationDeliveryCancelled:1',
      {
        aggregateType: 'Notification',
        rehydrate: (metadata, payload) =>
          NotificationDeliveryCancelledEvent.rehydrate(metadata, payload),
      },
    ],

    [
      'NotificationDeliveryAttemptRecorded:1',
      {
        aggregateType: 'Notification',
        rehydrate: (metadata, payload) =>
          NotificationDeliveryAttemptRecordedEvent.rehydrate(metadata, payload),
      },
    ],

    [
      'NotificationDeliveryRetryScheduled:1',
      {
        aggregateType: 'Notification',
        rehydrate: (metadata, payload) =>
          NotificationDeliveryRetryScheduledEvent.rehydrate(metadata, payload),
      },
    ],

    // =========================================================================
    // Notification Preference
    // =========================================================================

    [
      'NotificationPreferenceCreated:1',
      {
        aggregateType: 'NotificationPreference',
        rehydrate: (metadata, payload) =>
          NotificationPreferenceCreatedEvent.rehydrate(metadata, payload),
      },
    ],

    [
      'NotificationPreferenceUpdated:1',
      {
        aggregateType: 'NotificationPreference',
        rehydrate: (metadata, payload) =>
          NotificationPreferenceUpdatedEvent.rehydrate(metadata, payload),
      },
    ],
  ]);

  // ===========================================================================
  // Supports
  // ===========================================================================

  /**
   * Determines whether this registry supports an event name and version.
   */
  public supports(eventName: string, eventVersion: number): boolean {
    return this.rehydrators.has(`${eventName}:${eventVersion}`);
  }

  // ===========================================================================
  // Rehydrate
  // ===========================================================================

  /**
   * Reconstructs a persisted Notification domain event.
   *
   * The registry validates the event identity and aggregate type.
   *
   * The concrete event class validates its metadata and payload and preserves
   * the original event metadata.
   */
  public rehydrate(
    metadata: EventMetadata,
    payload: Record<string, unknown>,
  ): DomainEvent {
    if (!metadata || typeof metadata !== 'object') {
      throw new Error('Notification event rehydration requires metadata.');
    }

    if (
      typeof metadata.eventName !== 'string' ||
      metadata.eventName.trim().length === 0
    ) {
      throw new Error(
        'Notification event rehydration requires a valid event name.',
      );
    }

    if (
      typeof metadata.eventVersion !== 'number' ||
      !Number.isInteger(metadata.eventVersion) ||
      metadata.eventVersion < 1
    ) {
      throw new Error(
        'Notification event rehydration requires a valid event version.',
      );
    }

    const key = `${metadata.eventName}:${metadata.eventVersion}`;

    const definition = this.rehydrators.get(key);

    if (!definition) {
      throw new Error(
        `Unsupported Notification event: ${metadata.eventName} ` +
          `version ${metadata.eventVersion}`,
      );
    }

    if (metadata.aggregateType !== definition.aggregateType) {
      throw new Error(
        `Invalid aggregate type for Notification event ` +
          `${metadata.eventName}. Expected ${definition.aggregateType}, ` +
          `received ${metadata.aggregateType}.`,
      );
    }

    if (!payload || typeof payload !== 'object' || Array.isArray(payload)) {
      throw new Error(
        'Notification event rehydration requires a valid payload.',
      );
    }

    return definition.rehydrate(metadata, payload);
  }
}

// =============================================================================
// Default Export
// =============================================================================

export default NotificationEventRegistry;
