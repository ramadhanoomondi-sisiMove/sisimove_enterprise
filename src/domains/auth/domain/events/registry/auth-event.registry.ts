// -----------------------------------------------------------------------------
// Authentication Domain — Event Registry
// -----------------------------------------------------------------------------
//
// Central registry responsible for rehydrating Authentication domain events.
//
// Registered event families:
// 1. Authentication
// 2. Session
// 3. Device
// 4. Recovery
// 5. OTP Challenge
//
// Responsibilities:
// - Register supported Authentication domain events.
// - Resolve event rehydrators using event name and version.
// - Validate aggregate identity before rehydration.
// - Rehydrate events using their static rehydrate() methods.
// - Preserve original event metadata.
// - Reject unsupported or malformed events.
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
// Authentication Domain Events
// -----------------------------------------------------------------------------

import {
  // Authentication
  AuthenticationCreatedEvent,
  AuthenticationActivatedEvent,
  AuthenticationLockedEvent,
  AuthenticationUnlockedEvent,
  AuthenticationDisabledEvent,
  AuthenticationPasswordChangedEvent,
  AuthenticationAuthenticatedEvent,
  AuthenticationFailedEvent,

  // Session
  SessionCreatedEvent,
  SessionRefreshedEvent,
  SessionRevokedEvent,
  SessionExpiredEvent,
  SessionTokenReuseDetectedEvent,

  // Device
  DeviceCreatedEvent,
  DeviceTrustedEvent,
  DeviceSeenEvent,
  DeviceRevokedEvent,

  // Recovery
  RecoveryCreatedEvent,
  RecoveryCompletedEvent,
  RecoveryCancelledEvent,
  RecoveryExpiredEvent,

  // OTP Challenge
  OtpChallengeCreatedEvent,
  OtpChallengeVerifiedEvent,
  OtpChallengeFailedEvent,
  OtpChallengeExpiredEvent,
  OtpChallengeCancelledEvent,
} from '..';

// =============================================================================
// Types
// =============================================================================

type AuthenticationEventRehydrator = (
  metadata: EventMetadata,
  payload: Record<string, unknown>,
) => DomainEvent;

interface AuthenticationEventDefinition {
  readonly aggregateType: string;
  readonly rehydrate: AuthenticationEventRehydrator;
}

// =============================================================================
// Authentication Event Registry
// =============================================================================

export class AuthEventRegistry implements EventRehydrator {
  private readonly rehydrators = new Map<string, AuthenticationEventDefinition>(
    [
      // =========================================================================
      // Authentication
      // =========================================================================

      [
        'AuthenticationCreated:1',
        {
          aggregateType: 'Authentication',
          rehydrate: (metadata, payload) =>
            AuthenticationCreatedEvent.rehydrate(metadata, payload),
        },
      ],
      [
        'AuthenticationActivated:1',
        {
          aggregateType: 'Authentication',
          rehydrate: (metadata, payload) =>
            AuthenticationActivatedEvent.rehydrate(metadata, payload),
        },
      ],
      [
        'AuthenticationLocked:1',
        {
          aggregateType: 'Authentication',
          rehydrate: (metadata, payload) =>
            AuthenticationLockedEvent.rehydrate(metadata, payload),
        },
      ],
      [
        'AuthenticationUnlocked:1',
        {
          aggregateType: 'Authentication',
          rehydrate: (metadata, payload) =>
            AuthenticationUnlockedEvent.rehydrate(metadata, payload),
        },
      ],
      [
        'AuthenticationDisabled:1',
        {
          aggregateType: 'Authentication',
          rehydrate: (metadata, payload) =>
            AuthenticationDisabledEvent.rehydrate(metadata, payload),
        },
      ],
      [
        'AuthenticationPasswordChanged:1',
        {
          aggregateType: 'Authentication',
          rehydrate: (metadata, payload) =>
            AuthenticationPasswordChangedEvent.rehydrate(metadata, payload),
        },
      ],
      [
        'AuthenticationAuthenticated:1',
        {
          aggregateType: 'Authentication',
          rehydrate: (metadata, payload) =>
            AuthenticationAuthenticatedEvent.rehydrate(metadata, payload),
        },
      ],
      [
        'AuthenticationFailed:1',
        {
          aggregateType: 'Authentication',
          rehydrate: (metadata, payload) =>
            AuthenticationFailedEvent.rehydrate(metadata, payload),
        },
      ],

      // =========================================================================
      // Session
      // =========================================================================

      [
        'SessionCreated:1',
        {
          aggregateType: 'Session',
          rehydrate: (metadata, payload) =>
            SessionCreatedEvent.rehydrate(metadata, payload),
        },
      ],
      [
        'SessionRefreshed:1',
        {
          aggregateType: 'Session',
          rehydrate: (metadata, payload) =>
            SessionRefreshedEvent.rehydrate(metadata, payload),
        },
      ],
      [
        'SessionRevoked:1',
        {
          aggregateType: 'Session',
          rehydrate: (metadata, payload) =>
            SessionRevokedEvent.rehydrate(metadata, payload),
        },
      ],
      [
        'SessionExpired:1',
        {
          aggregateType: 'Session',
          rehydrate: (metadata, payload) =>
            SessionExpiredEvent.rehydrate(metadata, payload),
        },
      ],
      [
        'SessionTokenReuseDetected:1',
        {
          aggregateType: 'Session',
          rehydrate: (metadata, payload) =>
            SessionTokenReuseDetectedEvent.rehydrate(metadata, payload),
        },
      ],

      // =========================================================================
      // Device
      // =========================================================================

      [
        'DeviceCreated:1',
        {
          aggregateType: 'Device',
          rehydrate: (metadata, payload) =>
            DeviceCreatedEvent.rehydrate(metadata, payload),
        },
      ],
      [
        'DeviceTrusted:1',
        {
          aggregateType: 'Device',
          rehydrate: (metadata, payload) =>
            DeviceTrustedEvent.rehydrate(metadata, payload),
        },
      ],
      [
        'DeviceSeen:1',
        {
          aggregateType: 'Device',
          rehydrate: (metadata, payload) =>
            DeviceSeenEvent.rehydrate(metadata, payload),
        },
      ],
      [
        'DeviceRevoked:1',
        {
          aggregateType: 'Device',
          rehydrate: (metadata, payload) =>
            DeviceRevokedEvent.rehydrate(metadata, payload),
        },
      ],

      // =========================================================================
      // Recovery
      // =========================================================================

      [
        'RecoveryCreated:1',
        {
          aggregateType: 'Recovery',
          rehydrate: (metadata, payload) =>
            RecoveryCreatedEvent.rehydrate(metadata, payload),
        },
      ],
      [
        'RecoveryCompleted:1',
        {
          aggregateType: 'Recovery',
          rehydrate: (metadata, payload) =>
            RecoveryCompletedEvent.rehydrate(metadata, payload),
        },
      ],
      [
        'RecoveryCancelled:1',
        {
          aggregateType: 'Recovery',
          rehydrate: (metadata, payload) =>
            RecoveryCancelledEvent.rehydrate(metadata, payload),
        },
      ],
      [
        'RecoveryExpired:1',
        {
          aggregateType: 'Recovery',
          rehydrate: (metadata, payload) =>
            RecoveryExpiredEvent.rehydrate(metadata, payload),
        },
      ],

      // =========================================================================
      // OTP Challenge
      // =========================================================================

      [
        'OtpChallengeCreated:1',
        {
          aggregateType: 'OtpChallenge',
          rehydrate: (metadata, payload) =>
            OtpChallengeCreatedEvent.rehydrate(metadata, payload),
        },
      ],
      [
        'OtpChallengeVerified:1',
        {
          aggregateType: 'OtpChallenge',
          rehydrate: (metadata, payload) =>
            OtpChallengeVerifiedEvent.rehydrate(metadata, payload),
        },
      ],
      [
        'OtpChallengeFailed:1',
        {
          aggregateType: 'OtpChallenge',
          rehydrate: (metadata, payload) =>
            OtpChallengeFailedEvent.rehydrate(metadata, payload),
        },
      ],
      [
        'OtpChallengeExpired:1',
        {
          aggregateType: 'OtpChallenge',
          rehydrate: (metadata, payload) =>
            OtpChallengeExpiredEvent.rehydrate(metadata, payload),
        },
      ],
      [
        'OtpChallengeCancelled:1',
        {
          aggregateType: 'OtpChallenge',
          rehydrate: (metadata, payload) =>
            OtpChallengeCancelledEvent.rehydrate(metadata, payload),
        },
      ],
    ],
  );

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
   * Reconstructs a persisted Authentication domain event.
   *
   * Validates event identity and aggregate type before delegating payload
   * validation and metadata restoration to the concrete event class.
   */
  public rehydrate(
    metadata: EventMetadata,
    payload: Record<string, unknown>,
  ): DomainEvent {
    if (!metadata || typeof metadata !== 'object') {
      throw new Error('Authentication event rehydration requires metadata.');
    }

    if (
      typeof metadata.eventName !== 'string' ||
      metadata.eventName.trim().length === 0
    ) {
      throw new Error(
        'Authentication event metadata requires a valid event name.',
      );
    }

    if (!Number.isInteger(metadata.eventVersion) || metadata.eventVersion < 1) {
      throw new Error(
        'Authentication event metadata requires a valid event version.',
      );
    }

    if (
      typeof metadata.aggregateId !== 'string' ||
      metadata.aggregateId.trim().length === 0
    ) {
      throw new Error(
        'Authentication event metadata requires a valid aggregate ID.',
      );
    }

    if (
      typeof metadata.aggregateType !== 'string' ||
      metadata.aggregateType.trim().length === 0
    ) {
      throw new Error(
        'Authentication event metadata requires a valid aggregate type.',
      );
    }

    const key = `${metadata.eventName}:${metadata.eventVersion}`;

    const definition = this.rehydrators.get(key);

    if (!definition) {
      throw new Error(
        `Unsupported Authentication event: "${metadata.eventName}" ` +
          `version ${metadata.eventVersion}.`,
      );
    }

    if (metadata.aggregateType !== definition.aggregateType) {
      throw new Error(
        `Invalid aggregate type for Authentication event ` +
          `"${metadata.eventName}". Expected "${definition.aggregateType}", ` +
          `received "${metadata.aggregateType}".`,
      );
    }

    if (!payload || typeof payload !== 'object' || Array.isArray(payload)) {
      throw new Error(
        `Authentication event "${metadata.eventName}" ` +
          'requires a valid object payload.',
      );
    }

    return definition.rehydrate(metadata, payload);
  }
}

// =============================================================================
// Default Export
// =============================================================================

export default AuthEventRegistry;
