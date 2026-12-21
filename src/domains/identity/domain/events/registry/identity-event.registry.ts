// -----------------------------------------------------------------------------
// Identity Domain — Event Registry
// -----------------------------------------------------------------------------
//
// Central registry responsible for rehydrating Identity domain events.
//
// Registered event families:
//
// 1. Identity
// 2. Identity Role
// 3. Verification
// 4. Verification Request
// 5. Role
// 6. Permission
// 7. Role Permission
//
// Aggregate roots:
//
// 1. Identity
// 2. Verification
// 3. Role
// 4. Permission
// 5. RolePermission
//
// Responsibilities:
//
// - Register supported Identity domain events.
// - Resolve event rehydrators using event name and version.
// - Validate event metadata before rehydration.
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
// Identity Domain Events
// -----------------------------------------------------------------------------

import {
  // Identity
  IdentityCreatedEvent,
  IdentityActivatedEvent,
  IdentitySuspendedEvent,
  IdentityClosedEvent,
  IdentityEmailChangedEvent,
  IdentityPhoneNumberChangedEvent,

  // Identity Role
  IdentityRoleAssignedEvent,
  IdentityRoleRevokedEvent,

  // Verification
  VerificationCreatedEvent,
  VerificationApprovedEvent,
  VerificationRejectedEvent,
  VerificationExpiredEvent,

  // Verification Request
  VerificationRequestCreatedEvent,
  VerificationRequestSubmittedEvent,
  VerificationRequestApprovedEvent,
  VerificationRequestRejectedEvent,
  VerificationRequestCancelledEvent,

  // Role
  RoleCreatedEvent,
  RoleActivatedEvent,
  RoleDeactivatedEvent,

  // Permission
  PermissionCreatedEvent,
  PermissionActivatedEvent,
  PermissionDeactivatedEvent,

  // Role Permission
  RolePermissionAssignedEvent,
  RolePermissionRevokedEvent,
} from '..';

// =============================================================================
// Event Rehydrator
// =============================================================================

type IdentityEventRehydrator = (
  metadata: EventMetadata,
  payload: Record<string, unknown>,
) => DomainEvent;

// =============================================================================
// Identity Event Definition
// =============================================================================

interface IdentityEventDefinition {
  readonly aggregateType:
    | 'Identity'
    | 'Verification'
    | 'IdentityRole'
    | 'Role'
    | 'Permission'
    | 'RolePermission';

  readonly rehydrate: IdentityEventRehydrator;
}

// =============================================================================
// Identity Event Registry
// =============================================================================

export class IdentityEventRegistry implements EventRehydrator {
  // ===========================================================================
  // Registered Event Rehydrators
  // ===========================================================================

  private readonly rehydrators = new Map<string, IdentityEventDefinition>([
    // =========================================================================
    // Identity
    // =========================================================================

    [
      'IdentityCreated:1',
      {
        aggregateType: 'Identity',
        rehydrate: (metadata, payload) =>
          IdentityCreatedEvent.rehydrate(metadata, payload),
      },
    ],

    [
      'IdentityActivated:1',
      {
        aggregateType: 'Identity',
        rehydrate: (metadata, payload) =>
          IdentityActivatedEvent.rehydrate(metadata, payload),
      },
    ],

    [
      'IdentitySuspended:1',
      {
        aggregateType: 'Identity',
        rehydrate: (metadata, payload) =>
          IdentitySuspendedEvent.rehydrate(metadata, payload),
      },
    ],

    [
      'IdentityClosed:1',
      {
        aggregateType: 'Identity',
        rehydrate: (metadata, payload) =>
          IdentityClosedEvent.rehydrate(metadata, payload),
      },
    ],

    [
      'IdentityEmailChanged:1',
      {
        aggregateType: 'Identity',
        rehydrate: (metadata, payload) =>
          IdentityEmailChangedEvent.rehydrate(metadata, payload),
      },
    ],

    [
      'IdentityPhoneNumberChanged:1',
      {
        aggregateType: 'Identity',
        rehydrate: (metadata, payload) =>
          IdentityPhoneNumberChangedEvent.rehydrate(metadata, payload),
      },
    ],

    // =========================================================================
    // Identity Role
    // =========================================================================

    [
      'IdentityRoleAssigned:1',
      {
        aggregateType: 'IdentityRole',
        rehydrate: (metadata, payload) =>
          IdentityRoleAssignedEvent.rehydrate(metadata, payload),
      },
    ],

    [
      'IdentityRoleRevoked:1',
      {
        aggregateType: 'IdentityRole',
        rehydrate: (metadata, payload) =>
          IdentityRoleRevokedEvent.rehydrate(metadata, payload),
      },
    ],

    // =========================================================================
    // Verification
    // =========================================================================

    [
      'VerificationCreated:1',
      {
        aggregateType: 'Verification',
        rehydrate: (metadata, payload) =>
          VerificationCreatedEvent.rehydrate(metadata, payload),
      },
    ],

    [
      'VerificationApproved:1',
      {
        aggregateType: 'Verification',
        rehydrate: (metadata, payload) =>
          VerificationApprovedEvent.rehydrate(metadata, payload),
      },
    ],

    [
      'VerificationRejected:1',
      {
        aggregateType: 'Verification',
        rehydrate: (metadata, payload) =>
          VerificationRejectedEvent.rehydrate(metadata, payload),
      },
    ],

    [
      'VerificationExpired:1',
      {
        aggregateType: 'Verification',
        rehydrate: (metadata, payload) =>
          VerificationExpiredEvent.rehydrate(metadata, payload),
      },
    ],

    // =========================================================================
    // Verification Request
    // =========================================================================

    [
      'VerificationRequestCreated:1',
      {
        aggregateType: 'Verification',
        rehydrate: (metadata, payload) =>
          VerificationRequestCreatedEvent.rehydrate(metadata, payload),
      },
    ],

    [
      'VerificationRequestSubmitted:1',
      {
        aggregateType: 'Verification',
        rehydrate: (metadata, payload) =>
          VerificationRequestSubmittedEvent.rehydrate(metadata, payload),
      },
    ],

    [
      'VerificationRequestApproved:1',
      {
        aggregateType: 'Verification',
        rehydrate: (metadata, payload) =>
          VerificationRequestApprovedEvent.rehydrate(metadata, payload),
      },
    ],

    [
      'VerificationRequestRejected:1',
      {
        aggregateType: 'Verification',
        rehydrate: (metadata, payload) =>
          VerificationRequestRejectedEvent.rehydrate(metadata, payload),
      },
    ],

    [
      'VerificationRequestCancelled:1',
      {
        aggregateType: 'Verification',
        rehydrate: (metadata, payload) =>
          VerificationRequestCancelledEvent.rehydrate(metadata, payload),
      },
    ],

    // =========================================================================
    // Role
    // =========================================================================

    [
      'RoleCreated:1',
      {
        aggregateType: 'Role',
        rehydrate: (metadata, payload) =>
          RoleCreatedEvent.rehydrate(metadata, payload),
      },
    ],

    [
      'RoleActivated:1',
      {
        aggregateType: 'Role',
        rehydrate: (metadata, payload) =>
          RoleActivatedEvent.rehydrate(metadata, payload),
      },
    ],

    [
      'RoleDeactivated:1',
      {
        aggregateType: 'Role',
        rehydrate: (metadata, payload) =>
          RoleDeactivatedEvent.rehydrate(metadata, payload),
      },
    ],

    // =========================================================================
    // Permission
    // =========================================================================

    [
      'PermissionCreated:1',
      {
        aggregateType: 'Permission',
        rehydrate: (metadata, payload) =>
          PermissionCreatedEvent.rehydrate(metadata, payload),
      },
    ],

    [
      'PermissionActivated:1',
      {
        aggregateType: 'Permission',
        rehydrate: (metadata, payload) =>
          PermissionActivatedEvent.rehydrate(metadata, payload),
      },
    ],

    [
      'PermissionDeactivated:1',
      {
        aggregateType: 'Permission',
        rehydrate: (metadata, payload) =>
          PermissionDeactivatedEvent.rehydrate(metadata, payload),
      },
    ],

    // =========================================================================
    // Role Permission
    // =========================================================================

    [
      'RolePermissionAssigned:1',
      {
        aggregateType: 'RolePermission',
        rehydrate: (metadata, payload) =>
          RolePermissionAssignedEvent.rehydrate(metadata, payload),
      },
    ],

    [
      'RolePermissionRevoked:1',
      {
        aggregateType: 'RolePermission',
        rehydrate: (metadata, payload) =>
          RolePermissionRevokedEvent.rehydrate(metadata, payload),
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
   * Reconstructs a persisted Identity domain event.
   *
   * The registry is responsible for:
   *
   * - validating the event metadata structure;
   * - resolving the registered event definition;
   * - validating the aggregate type;
   * - delegating reconstruction to the concrete event class.
   *
   * The concrete event class remains responsible for validating its
   * event-specific payload and restoring its original metadata.
   */
  public rehydrate(
    metadata: EventMetadata,
    payload: Record<string, unknown>,
  ): DomainEvent {
    // -------------------------------------------------------------------------
    // 1. Validate Metadata Object
    // -------------------------------------------------------------------------

    if (
      metadata === null ||
      typeof metadata !== 'object' ||
      Array.isArray(metadata)
    ) {
      throw new Error('Identity event rehydration requires valid metadata.');
    }

    // -------------------------------------------------------------------------
    // 2. Validate Event Name
    // -------------------------------------------------------------------------

    if (
      typeof metadata.eventName !== 'string' ||
      metadata.eventName.trim().length === 0
    ) {
      throw new Error(
        'Identity event rehydration requires a valid event name.',
      );
    }

    // -------------------------------------------------------------------------
    // 3. Validate Event Version
    // -------------------------------------------------------------------------

    if (
      typeof metadata.eventVersion !== 'number' ||
      !Number.isInteger(metadata.eventVersion) ||
      metadata.eventVersion < 1
    ) {
      throw new Error(
        'Identity event rehydration requires a valid event version.',
      );
    }

    // -------------------------------------------------------------------------
    // 4. Validate Aggregate ID
    // -------------------------------------------------------------------------

    if (
      typeof metadata.aggregateId !== 'string' ||
      metadata.aggregateId.trim().length === 0
    ) {
      throw new Error(
        'Identity event rehydration requires a valid aggregate ID.',
      );
    }

    // -------------------------------------------------------------------------
    // 5. Validate Aggregate Type
    // -------------------------------------------------------------------------

    if (
      typeof metadata.aggregateType !== 'string' ||
      metadata.aggregateType.trim().length === 0
    ) {
      throw new Error(
        'Identity event rehydration requires a valid aggregate type.',
      );
    }

    // -------------------------------------------------------------------------
    // 6. Resolve Event Definition
    // -------------------------------------------------------------------------

    const key = `${metadata.eventName}:${metadata.eventVersion}`;

    const definition = this.rehydrators.get(key);

    if (!definition) {
      throw new Error(
        `Unsupported Identity event: ${metadata.eventName} ` +
          `version ${metadata.eventVersion}.`,
      );
    }

    // -------------------------------------------------------------------------
    // 7. Validate Aggregate Type Against Registration
    // -------------------------------------------------------------------------

    if (metadata.aggregateType !== definition.aggregateType) {
      throw new Error(
        `Invalid aggregate type for Identity event ` +
          `${metadata.eventName}. Expected ${definition.aggregateType}, ` +
          `received ${metadata.aggregateType}.`,
      );
    }

    // -------------------------------------------------------------------------
    // 8. Validate Payload
    // -------------------------------------------------------------------------

    if (
      payload === null ||
      typeof payload !== 'object' ||
      Array.isArray(payload)
    ) {
      throw new Error('Identity event rehydration requires a valid payload.');
    }

    // -------------------------------------------------------------------------
    // 9. Delegate to Concrete Event Rehydrator
    // -------------------------------------------------------------------------

    return definition.rehydrate(metadata, payload);
  }
}

// =============================================================================
// Default Export
// =============================================================================

export default IdentityEventRegistry;
