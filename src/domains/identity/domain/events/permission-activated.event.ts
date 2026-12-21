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
 * Emitted when a Permission becomes active.
 *
 * The Permission aggregate identity is stored in DomainEvent.metadata.
 *
 * The Permission public identity is included in the payload because it is the
 * externally meaningful identity of the activated Permission.
 */
export class PermissionActivatedEvent extends IdentityDomainEvent {
  // ---------------------------------------------------------------------------
  // Constructor
  // ---------------------------------------------------------------------------

  public constructor(
    aggregateId: string,
    publicId: PublicEntityId,
    code: string,
    resource: string,
    action: string,
    activatedAt: Date,
    correlationId: string,
    causationId?: string,
    eventVersion = 1,
    eventSchemaVersion = '1.0.0',
    restoredMetadata?: EventMetadata,
  ) {
    super(
      aggregateId,
      'Permission',
      'PermissionActivated',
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
    this.activatedAt = new Date(activatedAt);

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
   * Timestamp at which the Permission was activated.
   */
  public readonly activatedAt: Date;

  // ---------------------------------------------------------------------------
  // Rehydrate
  // ---------------------------------------------------------------------------

  /**
   * Reconstructs a persisted PermissionActivatedEvent.
   *
   * Validates the persisted payload and restores the original event metadata.
   */
  public static rehydrate(
    metadata: EventMetadata,
    payload: Record<string, unknown>,
  ): PermissionActivatedEvent {
    // -------------------------------------------------------------------------
    // Metadata Validation
    // -------------------------------------------------------------------------

    if (!metadata || typeof metadata !== 'object') {
      throw new Error(
        'PermissionActivatedEvent rehydration requires metadata.',
      );
    }

    if (
      metadata.eventName !== 'PermissionActivated' ||
      metadata.aggregateType !== 'Permission'
    ) {
      throw new Error(
        'Invalid metadata for PermissionActivatedEvent rehydration.',
      );
    }

    if (!Number.isInteger(metadata.eventVersion) || metadata.eventVersion < 1) {
      throw new Error(
        'PermissionActivatedEvent requires a valid event version.',
      );
    }

    if (
      typeof metadata.aggregateId !== 'string' ||
      metadata.aggregateId.trim().length === 0
    ) {
      throw new Error(
        'PermissionActivatedEvent requires a valid aggregate ID.',
      );
    }

    // -------------------------------------------------------------------------
    // Payload Validation
    // -------------------------------------------------------------------------

    if (!payload || typeof payload !== 'object' || Array.isArray(payload)) {
      throw new Error(
        'PermissionActivatedEvent requires a valid object payload.',
      );
    }

    if (
      typeof payload.publicId !== 'string' ||
      payload.publicId.trim().length === 0
    ) {
      throw new Error(
        'PermissionActivatedEvent requires a valid Permission public ID.',
      );
    }

    if (typeof payload.code !== 'string' || payload.code.trim().length === 0) {
      throw new Error(
        'PermissionActivatedEvent requires a valid Permission code.',
      );
    }

    if (
      typeof payload.resource !== 'string' ||
      payload.resource.trim().length === 0
    ) {
      throw new Error(
        'PermissionActivatedEvent requires a valid Permission resource.',
      );
    }

    if (
      typeof payload.action !== 'string' ||
      payload.action.trim().length === 0
    ) {
      throw new Error(
        'PermissionActivatedEvent requires a valid Permission action.',
      );
    }

    if (payload.isActive !== true) {
      throw new Error('PermissionActivatedEvent requires isActive to be true.');
    }

    if (
      typeof payload.activatedAt !== 'string' &&
      !(payload.activatedAt instanceof Date)
    ) {
      throw new Error(
        'PermissionActivatedEvent requires a valid activation timestamp.',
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

    const activatedAt = new Date(payload.activatedAt);

    if (Number.isNaN(activatedAt.getTime())) {
      throw new Error(
        'PermissionActivatedEvent contains an invalid activation timestamp.',
      );
    }

    // -------------------------------------------------------------------------
    // Event Reconstruction
    // -------------------------------------------------------------------------

    return new PermissionActivatedEvent(
      metadata.aggregateId,
      publicId,
      code,
      resource,
      action,
      activatedAt,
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

      isActive: true,

      activatedAt: this.activatedAt,
    };
  }
}
