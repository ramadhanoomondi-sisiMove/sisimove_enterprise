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
 * Emitted when a Permission becomes inactive.
 *
 * The Permission aggregate identity is stored in DomainEvent.metadata.
 *
 * The Permission public identity is included in the payload because it is the
 * externally meaningful identity of the deactivated Permission.
 */
export class PermissionDeactivatedEvent extends IdentityDomainEvent {
  // ---------------------------------------------------------------------------
  // Constructor
  // ---------------------------------------------------------------------------

  public constructor(
    aggregateId: string,
    publicId: PublicEntityId,
    code: string,
    resource: string,
    action: string,
    deactivatedAt: Date,
    correlationId: string,
    causationId?: string,
    eventVersion = 1,
    eventSchemaVersion = '1.0.0',
    restoredMetadata?: EventMetadata,
  ) {
    super(
      aggregateId,
      'Permission',
      'PermissionDeactivated',
      correlationId,
      causationId,
      eventVersion,
      eventSchemaVersion,
      restoredMetadata,
    );

    this.publicId = publicId;
    this.code = code;
    this.resource = resource;
    this.action = action;
    this.deactivatedAt = new Date(deactivatedAt);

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
   * Timestamp at which the Permission was deactivated.
   */
  public readonly deactivatedAt: Date;

  // ---------------------------------------------------------------------------
  // Rehydrate
  // ---------------------------------------------------------------------------

  /**
   * Reconstructs a persisted PermissionDeactivatedEvent.
   *
   * Validates the persisted payload and restores the original event metadata.
   */
  public static rehydrate(
    metadata: EventMetadata,
    payload: Record<string, unknown>,
  ): PermissionDeactivatedEvent {
    // -------------------------------------------------------------------------
    // Metadata Validation
    // -------------------------------------------------------------------------

    if (!metadata || typeof metadata !== 'object') {
      throw new Error(
        'PermissionDeactivatedEvent rehydration requires metadata.',
      );
    }

    if (
      metadata.eventName !== 'PermissionDeactivated' ||
      metadata.aggregateType !== 'Permission'
    ) {
      throw new Error(
        'Invalid metadata for PermissionDeactivatedEvent rehydration.',
      );
    }

    if (!Number.isInteger(metadata.eventVersion) || metadata.eventVersion < 1) {
      throw new Error(
        'PermissionDeactivatedEvent requires a valid event version.',
      );
    }

    if (
      typeof metadata.aggregateId !== 'string' ||
      metadata.aggregateId.trim().length === 0
    ) {
      throw new Error(
        'PermissionDeactivatedEvent requires a valid aggregate ID.',
      );
    }

    // -------------------------------------------------------------------------
    // Payload Validation
    // -------------------------------------------------------------------------

    if (!payload || typeof payload !== 'object' || Array.isArray(payload)) {
      throw new Error(
        'PermissionDeactivatedEvent requires a valid object payload.',
      );
    }

    if (
      typeof payload.publicId !== 'string' ||
      payload.publicId.trim().length === 0
    ) {
      throw new Error(
        'PermissionDeactivatedEvent requires a valid Permission public ID.',
      );
    }

    if (typeof payload.code !== 'string' || payload.code.trim().length === 0) {
      throw new Error(
        'PermissionDeactivatedEvent requires a valid Permission code.',
      );
    }

    if (
      typeof payload.resource !== 'string' ||
      payload.resource.trim().length === 0
    ) {
      throw new Error(
        'PermissionDeactivatedEvent requires a valid Permission resource.',
      );
    }

    if (
      typeof payload.action !== 'string' ||
      payload.action.trim().length === 0
    ) {
      throw new Error(
        'PermissionDeactivatedEvent requires a valid Permission action.',
      );
    }

    if (payload.isActive !== false) {
      throw new Error(
        'PermissionDeactivatedEvent requires isActive to be false.',
      );
    }

    if (
      typeof payload.deactivatedAt !== 'string' &&
      !(payload.deactivatedAt instanceof Date)
    ) {
      throw new Error(
        'PermissionDeactivatedEvent requires a valid deactivation timestamp.',
      );
    }

    // -------------------------------------------------------------------------
    // Value Object Reconstruction
    // -------------------------------------------------------------------------

    const publicId = new PublicEntityId(payload.publicId);

    const code = PermissionCode.create(payload.code).toString();

    const resource = PermissionResource.create(payload.resource).toString();

    const action = PermissionAction.create(payload.action).toString();

    // -------------------------------------------------------------------------
    // Timestamp Reconstruction
    // -------------------------------------------------------------------------

    const deactivatedAt = new Date(payload.deactivatedAt);

    if (Number.isNaN(deactivatedAt.getTime())) {
      throw new Error(
        'PermissionDeactivatedEvent contains an invalid deactivation timestamp.',
      );
    }

    // -------------------------------------------------------------------------
    // Event Reconstruction
    // -------------------------------------------------------------------------

    return new PermissionDeactivatedEvent(
      metadata.aggregateId,
      publicId,
      code,
      resource,
      action,
      deactivatedAt,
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

      code: this.code,

      resource: this.resource,

      action: this.action,

      isActive: false,

      deactivatedAt: this.deactivatedAt,
    };
  }
}
