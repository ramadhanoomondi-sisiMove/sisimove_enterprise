import type { EventMetadata } from '../../../../foundation/kernel/domain/domain-event';

// -----------------------------------------------------------------------------
// Foundation
// -----------------------------------------------------------------------------

import { PublicEntityId } from '../../../../foundation/kernel/domain/public-entity-id';

// -----------------------------------------------------------------------------
// Identity
// -----------------------------------------------------------------------------

import { IdentityDomainEvent } from './identity-domain.event';

// -----------------------------------------------------------------------------
// Value Objects
// -----------------------------------------------------------------------------

import { RoleCode } from '../value-objects/role-code.vo';
import { RoleName } from '../value-objects/role-name.vo';

// =============================================================================
// Event
// =============================================================================

/**
 * Emitted when a Role is created.
 *
 * RoleCode and RoleName remain domain value objects at the event boundary.
 * They are converted to primitives only when the event payload is serialized.
 */
export class RoleCreatedEvent extends IdentityDomainEvent {
  // ===========================================================================
  // Constructor
  // ===========================================================================

  public constructor(
    aggregateId: string,
    publicId: PublicEntityId,
    code: RoleCode,
    name: RoleName,
    description: string | undefined,
    displayOrder: number,
    isSystem: boolean,
    isActive: boolean,
    correlationId: string,
    causationId?: string,
    eventVersion = 1,
    eventSchemaVersion = '1.0.0',
    restoredMetadata?: EventMetadata,
  ) {
    super(
      aggregateId,
      'Role',
      'RoleCreated',
      correlationId,
      causationId,
      eventVersion,
      eventSchemaVersion,
      restoredMetadata,
    );

    this.publicId = publicId;
    this.code = code;
    this.name = name;
    this.description = description;
    this.displayOrder = displayOrder;
    this.isSystem = isSystem;
    this.isActive = isActive;

    Object.freeze(this);
  }

  // ===========================================================================
  // Properties
  // ===========================================================================

  /**
   * Public identity of the Role.
   */
  public readonly publicId: PublicEntityId;

  /**
   * Stable machine-readable Role code.
   */
  public readonly code: RoleCode;

  /**
   * Human-readable Role name.
   */
  public readonly name: RoleName;

  /**
   * Optional Role description.
   */
  public readonly description: string | undefined;

  /**
   * Administrative display ordering.
   */
  public readonly displayOrder: number;

  /**
   * Indicates whether the Role is system-managed.
   */
  public readonly isSystem: boolean;

  /**
   * Indicates whether the Role is currently active.
   */
  public readonly isActive: boolean;

  // ===========================================================================
  // Rehydrate
  // ===========================================================================

  /**
   * Reconstructs a persisted RoleCreatedEvent.
   *
   * Validates the persisted payload and restores the original event metadata.
   */
  public static rehydrate(
    metadata: EventMetadata,
    payload: Record<string, unknown>,
  ): RoleCreatedEvent {
    // -------------------------------------------------------------------------
    // Metadata Validation
    // -------------------------------------------------------------------------

    if (!metadata || typeof metadata !== 'object') {
      throw new Error('RoleCreatedEvent rehydration requires metadata.');
    }

    if (
      metadata.eventName !== 'RoleCreated' ||
      metadata.aggregateType !== 'Role'
    ) {
      throw new Error('Invalid metadata for RoleCreatedEvent rehydration.');
    }

    if (!Number.isInteger(metadata.eventVersion) || metadata.eventVersion < 1) {
      throw new Error('RoleCreatedEvent requires a valid event version.');
    }

    if (
      typeof metadata.aggregateId !== 'string' ||
      metadata.aggregateId.trim().length === 0
    ) {
      throw new Error('RoleCreatedEvent requires a valid aggregate ID.');
    }

    // -------------------------------------------------------------------------
    // Payload Validation
    // -------------------------------------------------------------------------

    if (!payload || typeof payload !== 'object' || Array.isArray(payload)) {
      throw new Error('RoleCreatedEvent requires a valid object payload.');
    }

    if (
      typeof payload.publicId !== 'string' ||
      payload.publicId.trim().length === 0
    ) {
      throw new Error('RoleCreatedEvent requires a valid Role public ID.');
    }

    if (typeof payload.code !== 'string' || payload.code.trim().length === 0) {
      throw new Error('RoleCreatedEvent requires a valid Role code.');
    }

    if (typeof payload.name !== 'string' || payload.name.trim().length === 0) {
      throw new Error('RoleCreatedEvent requires a valid Role name.');
    }

    if (
      payload.description !== undefined &&
      typeof payload.description !== 'string'
    ) {
      throw new Error('RoleCreatedEvent contains an invalid Role description.');
    }

    if (
      typeof payload.displayOrder !== 'number' ||
      !Number.isFinite(payload.displayOrder)
    ) {
      throw new Error('RoleCreatedEvent requires a valid display order.');
    }

    if (typeof payload.isSystem !== 'boolean') {
      throw new Error('RoleCreatedEvent requires a valid system-managed flag.');
    }

    if (typeof payload.isActive !== 'boolean') {
      throw new Error('RoleCreatedEvent requires a valid active flag.');
    }

    // -------------------------------------------------------------------------
    // Value Object Reconstruction
    // -------------------------------------------------------------------------

    const publicId = new PublicEntityId(payload.publicId);

    const code = RoleCode.create(payload.code);

    const name = RoleName.create(payload.name);

    // -------------------------------------------------------------------------
    // Event Reconstruction
    // -------------------------------------------------------------------------

    return new RoleCreatedEvent(
      metadata.aggregateId,
      publicId,
      code,
      name,
      payload.description,
      payload.displayOrder,
      payload.isSystem,
      payload.isActive,
      metadata.correlationId ?? metadata.aggregateId,
      metadata.causationId,
      metadata.eventVersion,
      metadata.eventSchemaVersion,
      metadata,
    );
  }

  // ===========================================================================
  // Payload
  // ===========================================================================

  protected override getPayload(): Record<string, unknown> {
    return {
      ...this.getBasePayload(),

      publicId: this.publicId.toString(),

      code: this.code.toString(),

      name: this.name.toString(),

      description: this.description,

      displayOrder: this.displayOrder,

      isSystem: this.isSystem,

      isActive: this.isActive,
    };
  }
}
