// -----------------------------------------------------------------------------
// sisiMove — Platform Ownership Audit Event Entity
// -----------------------------------------------------------------------------
//
// Represents an immutable audit event recorded during the platform ownership
// lifecycle.
//
// Responsibilities:
//
// - Represent a platform ownership audit event.
// - Record the event type and the actor responsible, where applicable.
// - Preserve previous and new owner identity references.
// - Associate an event with an ownership change request when applicable.
// - Preserve the reason and metadata associated with the event.
// - Validate audit event properties and invariants.
// - Support creation and persistence rehydration.
//
// Non-responsibilities:
//
// - Execute ownership transfers.
// - Authorize ownership changes.
// - Update or delete existing audit events.
// - Perform persistence operations.
// - Resolve Identity records.
// - Orchestrate ownership lifecycle workflows.
//
// Audit events are append-only domain records.
//
// -----------------------------------------------------------------------------

// =============================================================================
// Foundation
// =============================================================================

import { Entity } from '../../../../foundation/kernel/domain/entity';
import { UniqueEntityId } from '../../../../foundation/kernel/domain/unique-entity-id';

// =============================================================================
// Exceptions
// =============================================================================

import { PlatformOwnershipInvariantException } from '../exceptions/platform-ownership-invariant.exception';

// =============================================================================
// Value Objects
// =============================================================================

import { PlatformOwnershipAuditEventPublicId } from '../value-objects/platform-ownership-audit-event-public-id.vo';
import { PlatformOwnershipAuditEventType } from '../value-objects/platform-ownership-audit-event-type.vo';
import { PlatformOwnershipActorPublicId } from '../value-objects/platform-ownership-actor-public-id.vo';
import { PlatformOwnerIdentityPublicId } from '../value-objects/platform-owner-identity-public-id.vo';
import { PlatformOwnershipChangeRequestPublicId } from '../value-objects/platform-ownership-change-request-public-id.vo';
import { PlatformOwnershipReason } from '../value-objects/platform-ownership-reason.vo';

// =============================================================================
// Properties
// =============================================================================

/**
 * Properties required to represent a Platform Ownership Audit Event.
 */
export interface PlatformOwnershipAuditEventProps {
  /** Type of ownership lifecycle event. */
  type: PlatformOwnershipAuditEventType;

  /** Identity that initiated the event, when applicable. */
  actorIdentityPublicId?: PlatformOwnershipActorPublicId | undefined;

  /** Owner identity before the event, when applicable. */
  previousOwnerIdentityPublicId?: PlatformOwnerIdentityPublicId | undefined;

  /** Owner identity after the event, when applicable. */
  newOwnerIdentityPublicId?: PlatformOwnerIdentityPublicId | undefined;

  /** Ownership change request associated with the event, when applicable. */
  changeRequestPublicId?: PlatformOwnershipChangeRequestPublicId | undefined;

  /** Reason associated with the event, when applicable. */
  reason?: PlatformOwnershipReason | undefined;

  /** Additional structured event information. */
  metadata?: Record<string, unknown> | undefined;

  /** Date and time the event was recorded. */
  createdAt: Date;
}

// =============================================================================
// Entity
// =============================================================================

export class PlatformOwnershipAuditEventEntity extends Entity<
  PlatformOwnershipAuditEventProps,
  PlatformOwnershipAuditEventPublicId
> {
  // ===========================================================================
  // Constructor
  // ===========================================================================

  public constructor(
    props: PlatformOwnershipAuditEventProps,
    id: UniqueEntityId,
    publicId: PlatformOwnershipAuditEventPublicId,
  ) {
    super(props, id, publicId);
  }

  // ===========================================================================
  // Factory
  // ===========================================================================

  /**
   * Creates a new Platform Ownership Audit Event.
   */
  public static create(
    props: PlatformOwnershipAuditEventProps,
  ): PlatformOwnershipAuditEventEntity {
    this.ensureValidProps(props);

    const entity = new PlatformOwnershipAuditEventEntity(
      this.cloneProps(props),
      new UniqueEntityId(),
      new PlatformOwnershipAuditEventPublicId(),
    );

    entity.validateInvariants();

    return entity;
  }

  /**
   * Reconstructs an existing Platform Ownership Audit Event.
   *
   * Intended for persistence rehydration.
   */
  public static rehydrate(
    props: PlatformOwnershipAuditEventProps,
    id: UniqueEntityId,
    publicId: PlatformOwnershipAuditEventPublicId,
  ): PlatformOwnershipAuditEventEntity {
    this.ensureValidProps(props);
    this.ensureValidId(id);
    this.ensureValidPublicId(publicId);

    const entity = new PlatformOwnershipAuditEventEntity(
      this.cloneProps(props),
      id,
      publicId,
    );

    entity.validateInvariants();

    return entity;
  }

  // ===========================================================================
  // Identity
  // ===========================================================================

  public override get publicId(): PlatformOwnershipAuditEventPublicId {
    return super.publicId;
  }

  public override get id(): UniqueEntityId {
    return super.id;
  }

  // ===========================================================================
  // Event Properties
  // ===========================================================================

  public get type(): PlatformOwnershipAuditEventType {
    return this.props.type;
  }

  public get actorIdentityPublicId():
    PlatformOwnershipActorPublicId | undefined {
    return this.props.actorIdentityPublicId;
  }

  public get previousOwnerIdentityPublicId():
    PlatformOwnerIdentityPublicId | undefined {
    return this.props.previousOwnerIdentityPublicId;
  }

  public get newOwnerIdentityPublicId():
    PlatformOwnerIdentityPublicId | undefined {
    return this.props.newOwnerIdentityPublicId;
  }

  public get changeRequestPublicId():
    PlatformOwnershipChangeRequestPublicId | undefined {
    return this.props.changeRequestPublicId;
  }

  public get reason(): PlatformOwnershipReason | undefined {
    return this.props.reason;
  }

  public get metadata(): Record<string, unknown> | undefined {
    return this.cloneMetadata(this.props.metadata);
  }

  public get createdAt(): Date {
    return this.cloneDate(this.props.createdAt);
  }

  // ===========================================================================
  // Invariants
  // ===========================================================================

  /**
   * Ensures the audit event satisfies its domain invariants.
   */
  private validateInvariants(): void {
    PlatformOwnershipAuditEventEntity.ensureValidProps(this.props);
  }

  // ===========================================================================
  // Static Guards
  // ===========================================================================

  private static ensureValidProps(
    props: PlatformOwnershipAuditEventProps,
  ): void {
    if (!props || typeof props !== 'object') {
      throw new PlatformOwnershipInvariantException(
        'Platform ownership audit event properties are required.',
      );
    }

    if (!(props.type instanceof PlatformOwnershipAuditEventType)) {
      throw new PlatformOwnershipInvariantException(
        'A valid platform ownership audit event type is required.',
      );
    }

    this.ensureOptionalInstance(
      props.actorIdentityPublicId,
      PlatformOwnershipActorPublicId,
      'Actor identity public ID',
    );

    this.ensureOptionalInstance(
      props.previousOwnerIdentityPublicId,
      PlatformOwnerIdentityPublicId,
      'Previous owner identity public ID',
    );

    this.ensureOptionalInstance(
      props.newOwnerIdentityPublicId,
      PlatformOwnerIdentityPublicId,
      'New owner identity public ID',
    );

    this.ensureOptionalInstance(
      props.changeRequestPublicId,
      PlatformOwnershipChangeRequestPublicId,
      'Ownership change request public ID',
    );

    if (
      props.reason !== undefined &&
      !(props.reason instanceof PlatformOwnershipReason)
    ) {
      throw new PlatformOwnershipInvariantException(
        'Ownership audit event reason must be a valid domain value object.',
      );
    }

    this.ensureValidMetadata(props.metadata);
    this.ensureValidDate(props.createdAt, 'Created at');
  }

  private static ensureOptionalInstance<T>(
    value: T | undefined,
    expectedClass: new (...args: never[]) => T,
    label: string,
  ): void {
    if (value !== undefined && !(value instanceof expectedClass)) {
      throw new PlatformOwnershipInvariantException(
        `${label} must be a valid domain value object.`,
      );
    }
  }

  private static ensureValidMetadata(
    metadata: Record<string, unknown> | undefined,
  ): void {
    if (metadata === undefined) {
      return;
    }

    if (
      metadata === null ||
      typeof metadata !== 'object' ||
      Array.isArray(metadata)
    ) {
      throw new PlatformOwnershipInvariantException(
        'Audit event metadata must be a valid object.',
      );
    }
  }

  private static ensureValidDate(value: Date, label: string): void {
    if (!(value instanceof Date) || Number.isNaN(value.getTime())) {
      throw new PlatformOwnershipInvariantException(
        `${label} must be a valid date.`,
      );
    }
  }

  private static ensureValidId(id: UniqueEntityId): void {
    if (!(id instanceof UniqueEntityId)) {
      throw new PlatformOwnershipInvariantException(
        'A valid internal audit event ID is required.',
      );
    }
  }

  private static ensureValidPublicId(
    publicId: PlatformOwnershipAuditEventPublicId,
  ): void {
    if (!(publicId instanceof PlatformOwnershipAuditEventPublicId)) {
      throw new PlatformOwnershipInvariantException(
        'A valid platform ownership audit event public ID is required.',
      );
    }
  }

  // ===========================================================================
  // Defensive Copies
  // ===========================================================================

  private static cloneProps(
    props: PlatformOwnershipAuditEventProps,
  ): PlatformOwnershipAuditEventProps {
    return {
      ...props,
      createdAt: this.cloneDate(props.createdAt),
      metadata: this.cloneMetadata(props.metadata),
    };
  }

  private static cloneDate(value: Date): Date {
    return new Date(value.getTime());
  }

  private cloneDate(value: Date): Date {
    return new Date(value.getTime());
  }

  private static cloneMetadata(
    metadata: Record<string, unknown> | undefined,
  ): Record<string, unknown> | undefined {
    if (metadata === undefined) {
      return undefined;
    }

    return structuredClone(metadata);
  }

  private cloneMetadata(
    metadata: Record<string, unknown> | undefined,
  ): Record<string, unknown> | undefined {
    if (metadata === undefined) {
      return undefined;
    }

    return structuredClone(metadata);
  }
}
