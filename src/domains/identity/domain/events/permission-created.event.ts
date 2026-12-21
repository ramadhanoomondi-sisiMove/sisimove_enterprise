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

import {
  PermissionCode,
  PermissionResource,
  PermissionAction,
} from '../value-objects';

// -----------------------------------------------------------------------------
// Event
// -----------------------------------------------------------------------------

/**
 * Emitted when a Permission is created.
 *
 * The Permission aggregate identity is stored in DomainEvent.metadata.
 *
 * The Permission public identity is included in the payload because it is the
 * externally meaningful identity of the newly created Permission.
 */
export class PermissionCreatedEvent extends IdentityDomainEvent {
  // ---------------------------------------------------------------------------
  // Constructor
  // ---------------------------------------------------------------------------

  public constructor(
    aggregateId: string,
    publicId: PublicEntityId,
    name: string,
    code: string,
    resource: string,
    action: string,
    description: string | undefined,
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
      'Permission',
      'PermissionCreated',
      correlationId,
      causationId,
      eventVersion,
      eventSchemaVersion,
      restoredMetadata,
    );

    this.publicId = publicId;
    this.name = name;
    this.code = code;
    this.resource = resource;
    this.action = action;
    this.description = description;
    this.isSystem = isSystem;
    this.isActive = isActive;

    Object.freeze(this);
  }

  // ---------------------------------------------------------------------------
  // Properties
  // ---------------------------------------------------------------------------

  /**
   * Public identity of the Permission.
   */
  public readonly publicId: PublicEntityId;

  /**
   * Human-readable Permission name.
   */
  public readonly name: string;

  /**
   * Stable machine-readable Permission code.
   */
  public readonly code: string;

  /**
   * Resource protected by the Permission.
   */
  public readonly resource: string;

  /**
   * Action authorized by the Permission.
   */
  public readonly action: string;

  /**
   * Optional Permission description.
   */
  public readonly description: string | undefined;

  /**
   * Indicates whether the Permission is system-managed.
   */
  public readonly isSystem: boolean;

  /**
   * Indicates whether the Permission is currently active.
   */
  public readonly isActive: boolean;

  // ---------------------------------------------------------------------------
  // Rehydrate
  // ---------------------------------------------------------------------------

  /**
   * Reconstructs a persisted PermissionCreatedEvent.
   *
   * Validates the persisted payload and restores the original event metadata.
   */
  public static rehydrate(
    metadata: EventMetadata,
    payload: Record<string, unknown>,
  ): PermissionCreatedEvent {
    // -------------------------------------------------------------------------
    // Metadata Validation
    // -------------------------------------------------------------------------

    if (!metadata || typeof metadata !== 'object') {
      throw new Error('PermissionCreatedEvent rehydration requires metadata.');
    }

    if (
      metadata.eventName !== 'PermissionCreated' ||
      metadata.aggregateType !== 'Permission'
    ) {
      throw new Error(
        'Invalid metadata for PermissionCreatedEvent rehydration.',
      );
    }

    if (!Number.isInteger(metadata.eventVersion) || metadata.eventVersion < 1) {
      throw new Error('PermissionCreatedEvent requires a valid event version.');
    }

    if (
      typeof metadata.aggregateId !== 'string' ||
      metadata.aggregateId.trim().length === 0
    ) {
      throw new Error('PermissionCreatedEvent requires a valid aggregate ID.');
    }

    // -------------------------------------------------------------------------
    // Payload Validation
    // -------------------------------------------------------------------------

    if (!payload || typeof payload !== 'object' || Array.isArray(payload)) {
      throw new Error(
        'PermissionCreatedEvent requires a valid object payload.',
      );
    }

    if (
      typeof payload.publicId !== 'string' ||
      payload.publicId.trim().length === 0
    ) {
      throw new Error(
        'PermissionCreatedEvent requires a valid Permission public ID.',
      );
    }

    if (typeof payload.name !== 'string' || payload.name.trim().length === 0) {
      throw new Error(
        'PermissionCreatedEvent requires a valid Permission name.',
      );
    }

    if (typeof payload.code !== 'string' || payload.code.trim().length === 0) {
      throw new Error(
        'PermissionCreatedEvent requires a valid Permission code.',
      );
    }

    if (
      typeof payload.resource !== 'string' ||
      payload.resource.trim().length === 0
    ) {
      throw new Error(
        'PermissionCreatedEvent requires a valid Permission resource.',
      );
    }

    if (
      typeof payload.action !== 'string' ||
      payload.action.trim().length === 0
    ) {
      throw new Error(
        'PermissionCreatedEvent requires a valid Permission action.',
      );
    }

    if (
      payload.description !== undefined &&
      typeof payload.description !== 'string'
    ) {
      throw new Error(
        'PermissionCreatedEvent contains an invalid Permission description.',
      );
    }

    if (typeof payload.isSystem !== 'boolean') {
      throw new Error(
        'PermissionCreatedEvent requires a valid system-managed flag.',
      );
    }

    if (typeof payload.isActive !== 'boolean') {
      throw new Error('PermissionCreatedEvent requires a valid active flag.');
    }

    // -------------------------------------------------------------------------
    // Value Object Reconstruction
    // -------------------------------------------------------------------------

    const publicId = new PublicEntityId(payload.publicId);

    const code = PermissionCode.create(payload.code).toString();

    const resource = PermissionResource.create(payload.resource).toString();

    const action = PermissionAction.create(payload.action).toString();

    // -------------------------------------------------------------------------
    // Event Reconstruction
    // -------------------------------------------------------------------------

    return new PermissionCreatedEvent(
      metadata.aggregateId,
      publicId,
      payload.name,
      code,
      resource,
      action,
      payload.description,
      payload.isSystem,
      payload.isActive,
      metadata.correlationId ?? metadata.aggregateId,
      metadata.causationId,
      metadata.eventVersion,
      metadata.eventSchemaVersion,
      metadata,
    );
  }

  // ---------------------------------------------------------------------------
  // Payload
  // ---------------------------------------------------------------------------

  protected override getPayload(): Record<string, unknown> {
    return {
      ...this.getBasePayload(),

      publicId: this.publicId.toString(),

      name: this.name,

      code: this.code,

      resource: this.resource,

      action: this.action,

      description: this.description,

      isSystem: this.isSystem,

      isActive: this.isActive,
    };
  }
}
