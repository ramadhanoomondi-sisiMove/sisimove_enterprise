// -----------------------------------------------------------------------------
// Path: src/domains/journey/infrastructure/events/journey-event.registry.ts
// -----------------------------------------------------------------------------
//
// sisiMove — Journey Domain Event Registry
//
// Central registry responsible for rehydrating persisted Journey domain events.
//
// Registered event families:
// 1. Journey
//
// Responsibilities:
// - Register supported Journey domain events.
// - Resolve event rehydrators using event name and version.
// - Validate event metadata and aggregate identity.
// - Validate event payload structure.
// - Rehydrate events using their static rehydrate() methods.
// - Preserve original event metadata.
// - Reject unsupported or malformed events.
// - Prevent events from being rehydrated under an incorrect aggregate type.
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
// Journey Domain Events
// -----------------------------------------------------------------------------

import {
  JourneyCreatedEvent,
  JourneyPublishedEvent,
  JourneyStartedEvent,
  JourneyCompletedEvent,
  JourneyCancelledEvent,
  JourneyExpiredEvent,
} from '..';

// =============================================================================
// Types
// =============================================================================

type JourneyEventRehydrator = (
  metadata: EventMetadata,
  payload: Record<string, unknown>,
) => DomainEvent;

interface JourneyEventDefinition {
  readonly aggregateType: 'Journey';
  readonly rehydrate: JourneyEventRehydrator;
}

// =============================================================================
// Journey Event Registry
// =============================================================================

export class JourneyEventRegistry implements EventRehydrator {
  // ---------------------------------------------------------------------------
  // Event Rehydrators
  // ---------------------------------------------------------------------------

  private readonly rehydrators = new Map<string, JourneyEventDefinition>([
    // =========================================================================
    // Journey Lifecycle
    // =========================================================================

    [
      'JourneyCreated:1',
      {
        aggregateType: 'Journey',
        rehydrate: (metadata, payload) =>
          JourneyCreatedEvent.rehydrate(metadata, payload),
      },
    ],

    [
      'JourneyPublished:1',
      {
        aggregateType: 'Journey',
        rehydrate: (metadata, payload) =>
          JourneyPublishedEvent.rehydrate(metadata, payload),
      },
    ],

    [
      'JourneyStarted:1',
      {
        aggregateType: 'Journey',
        rehydrate: (metadata, payload) =>
          JourneyStartedEvent.rehydrate(metadata, payload),
      },
    ],

    [
      'JourneyCompleted:1',
      {
        aggregateType: 'Journey',
        rehydrate: (metadata, payload) =>
          JourneyCompletedEvent.rehydrate(metadata, payload),
      },
    ],

    [
      'JourneyCancelled:1',
      {
        aggregateType: 'Journey',
        rehydrate: (metadata, payload) =>
          JourneyCancelledEvent.rehydrate(metadata, payload),
      },
    ],

    [
      'JourneyExpired:1',
      {
        aggregateType: 'Journey',
        rehydrate: (metadata, payload) =>
          JourneyExpiredEvent.rehydrate(metadata, payload),
      },
    ],
  ]);

  // ===========================================================================
  // Supports
  // ===========================================================================

  /**
   * Determines whether this registry supports an event name and version.
   *
   * Returns false for unsupported event names and versions.
   */
  public supports(eventName: string, eventVersion: number): boolean {
    if (
      typeof eventName !== 'string' ||
      eventName.trim().length === 0 ||
      !Number.isInteger(eventVersion) ||
      eventVersion < 1
    ) {
      return false;
    }

    return this.rehydrators.has(`${eventName}:${eventVersion}`);
  }

  // ===========================================================================
  // Rehydrate
  // ===========================================================================

  /**
   * Reconstructs a persisted Journey domain event.
   *
   * Validates event metadata and aggregate identity before delegating
   * event-specific payload validation and metadata restoration to the
   * concrete event class.
   *
   * Original event metadata is preserved during rehydration.
   */
  public rehydrate(
    metadata: EventMetadata,
    payload: Record<string, unknown>,
  ): DomainEvent {
    // -------------------------------------------------------------------------
    // 1. Validate metadata
    // -------------------------------------------------------------------------

    if (!metadata || typeof metadata !== 'object') {
      throw new Error('Journey event rehydration requires metadata.');
    }

    if (
      typeof metadata.eventName !== 'string' ||
      metadata.eventName.trim().length === 0
    ) {
      throw new Error('Journey event metadata requires a valid event name.');
    }

    if (!Number.isInteger(metadata.eventVersion) || metadata.eventVersion < 1) {
      throw new Error('Journey event metadata requires a valid event version.');
    }

    if (
      typeof metadata.aggregateId !== 'string' ||
      metadata.aggregateId.trim().length === 0
    ) {
      throw new Error('Journey event metadata requires a valid aggregate ID.');
    }

    if (
      typeof metadata.aggregateType !== 'string' ||
      metadata.aggregateType.trim().length === 0
    ) {
      throw new Error(
        'Journey event metadata requires a valid aggregate type.',
      );
    }

    // -------------------------------------------------------------------------
    // 2. Resolve event definition
    // -------------------------------------------------------------------------

    const key = `${metadata.eventName}:${metadata.eventVersion}`;

    const definition = this.rehydrators.get(key);

    if (!definition) {
      throw new Error(
        `Unsupported Journey event: "${metadata.eventName}" ` +
          `version ${metadata.eventVersion}.`,
      );
    }

    // -------------------------------------------------------------------------
    // 3. Validate aggregate identity
    // -------------------------------------------------------------------------

    if (metadata.aggregateType !== definition.aggregateType) {
      throw new Error(
        `Invalid aggregate type for Journey event ` +
          `"${metadata.eventName}". Expected "${definition.aggregateType}", ` +
          `received "${metadata.aggregateType}".`,
      );
    }

    // -------------------------------------------------------------------------
    // 4. Validate payload
    // -------------------------------------------------------------------------

    if (!payload || typeof payload !== 'object' || Array.isArray(payload)) {
      throw new Error(
        `Journey event "${metadata.eventName}" ` +
          'requires a valid object payload.',
      );
    }

    // -------------------------------------------------------------------------
    // 5. Rehydrate concrete event
    // -------------------------------------------------------------------------

    return definition.rehydrate(metadata, payload);
  }
}

// =============================================================================
// Default Export
// =============================================================================

export default JourneyEventRegistry;
