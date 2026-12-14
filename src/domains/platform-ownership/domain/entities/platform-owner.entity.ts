// -----------------------------------------------------------------------------
// Platform Owner — Entity
// -----------------------------------------------------------------------------
//
// Represents the designated SisiMove Platform Owner.
//
// Responsibilities:
//
// - Maintain Platform Owner internal identity.
// - Maintain Platform Owner public identity.
// - Maintain the designated owner's Identity public ID.
// - Maintain appointment information.
// - Maintain ownership version.
// - Maintain creation and update timestamps.
// - Enforce entity-level ownership invariants.
//
// This entity does NOT:
//
// - perform ownership authorization;
// - perform ownership transfers independently;
// - access Prisma;
// - access repositories;
// - perform Identity database lookups;
// - manage administrator permissions;
// - provision the initial owner;
// - execute ownership recovery workflows.
//
// Ownership lifecycle orchestration belongs to PlatformOwnershipAggregate.
//
// Persistence belongs to infrastructure.
//
// Application workflow orchestration belongs to the application layer.
//
// -----------------------------------------------------------------------------

// -----------------------------------------------------------------------------
// Foundation
// -----------------------------------------------------------------------------

import { Entity } from '../../../../foundation/kernel/domain/entity';

import { UniqueEntityId } from '../../../../foundation/kernel/domain/unique-entity-id';

// -----------------------------------------------------------------------------
// Exceptions
// -----------------------------------------------------------------------------

import { PlatformOwnershipInvariantException } from '../exceptions/platform-ownership-invariant.exception';

// -----------------------------------------------------------------------------
// Value Objects
// -----------------------------------------------------------------------------

import { PlatformOwnerPublicId } from '../value-objects/platform-owner-public-id.vo';

import { PlatformOwnerIdentityPublicId } from '../value-objects/platform-owner-identity-public-id.vo';

import { PlatformOwnerAppointedByPublicId } from '../value-objects/platform-owner-appointed-by-public-id.vo';

// =============================================================================
// Props
// =============================================================================

export interface PlatformOwnerProps {
  /**
   * Identity public ID of the designated SisiMove Platform Owner.
   *
   * References Identity.publicId.
   */
  ownerIdentityPublicId: PlatformOwnerIdentityPublicId;

  /**
   * Date and time the Platform Owner was appointed.
   */
  appointedAt: Date;

  /**
   * Identity public ID of the actor who appointed the owner.
   *
   * Undefined during controlled initial system provisioning.
   */
  appointedByIdentityPublicId: PlatformOwnerAppointedByPublicId | undefined;

  /**
   * Ownership record version.
   *
   * Incremented by controlled ownership lifecycle operations.
   */
  version: number;

  /**
   * Platform Owner creation timestamp.
   */
  createdAt: Date;

  /**
   * Platform Owner last-update timestamp.
   */
  updatedAt: Date;
}

// =============================================================================
// Entity
// =============================================================================

export class PlatformOwnerEntity extends Entity<
  PlatformOwnerProps,
  PlatformOwnerPublicId
> {
  // ===========================================================================
  // Constructor
  // ===========================================================================

  public constructor(
    props: PlatformOwnerProps,
    id?: UniqueEntityId,
    publicId?: PlatformOwnerPublicId,
  ) {
    super(props, id, publicId);
  }

  // ===========================================================================
  // Factory
  // ===========================================================================

  /**
   * Creates the initial Platform Owner entity.
   *
   * Newly created ownership records begin at version 1.
   */
  public static create(
    ownerIdentityPublicId: PlatformOwnerIdentityPublicId,
    appointedByIdentityPublicId:
      PlatformOwnerAppointedByPublicId | undefined = undefined,
    appointedAt: Date = new Date(),
  ): PlatformOwnerEntity {
    PlatformOwnerEntity.ensureOwnerIdentityPublicId(ownerIdentityPublicId);

    PlatformOwnerEntity.ensureAppointedByIdentityPublicId(
      appointedByIdentityPublicId,
    );

    PlatformOwnerEntity.ensureValidDate(appointedAt, 'appointment date');

    const timestamp = PlatformOwnerEntity.cloneDate(appointedAt);

    const entity = new PlatformOwnerEntity(
      {
        ownerIdentityPublicId,

        appointedAt: timestamp,

        appointedByIdentityPublicId,

        version: 1,

        createdAt: PlatformOwnerEntity.cloneDate(timestamp),

        updatedAt: PlatformOwnerEntity.cloneDate(timestamp),
      },

      new UniqueEntityId(),

      new PlatformOwnerPublicId(),
    );

    entity.validateInvariants();

    return entity;
  }

  // ===========================================================================
  // Rehydration
  // ===========================================================================

  /**
   * Rehydrates a persisted Platform Owner entity.
   *
   * Rehydration never performs ownership transfer or emits domain events.
   */
  public static rehydrate(
    props: PlatformOwnerProps,
    id: UniqueEntityId,
    publicId: PlatformOwnerPublicId,
  ): PlatformOwnerEntity {
    if (props === undefined) {
      throw new PlatformOwnershipInvariantException(
        'Platform Owner properties are required for rehydration.',
      );
    }

    if (id === undefined) {
      throw new PlatformOwnershipInvariantException(
        'Platform Owner internal identity is required for rehydration.',
      );
    }

    if (publicId === undefined) {
      throw new PlatformOwnershipInvariantException(
        'Platform Owner public identity is required for rehydration.',
      );
    }

    PlatformOwnerEntity.ensureOwnerIdentityPublicId(
      props.ownerIdentityPublicId,
    );

    PlatformOwnerEntity.ensureAppointedByIdentityPublicId(
      props.appointedByIdentityPublicId,
    );

    PlatformOwnerEntity.ensureValidDate(props.appointedAt, 'appointment date');

    PlatformOwnerEntity.ensureValidDate(props.createdAt, 'creation date');

    PlatformOwnerEntity.ensureValidDate(props.updatedAt, 'updated date');

    PlatformOwnerEntity.ensureValidVersion(props.version);

    if (props.appointedAt.getTime() < props.createdAt.getTime()) {
      throw new PlatformOwnershipInvariantException(
        'Platform Owner appointment date cannot be before creation date.',
      );
    }

    if (props.updatedAt.getTime() < props.createdAt.getTime()) {
      throw new PlatformOwnershipInvariantException(
        'Platform Owner updated date cannot be before creation date.',
      );
    }

    const entity = new PlatformOwnerEntity(
      {
        ownerIdentityPublicId: props.ownerIdentityPublicId,

        appointedAt: PlatformOwnerEntity.cloneDate(props.appointedAt),

        appointedByIdentityPublicId: props.appointedByIdentityPublicId,

        version: props.version,

        createdAt: PlatformOwnerEntity.cloneDate(props.createdAt),

        updatedAt: PlatformOwnerEntity.cloneDate(props.updatedAt),
      },

      id,

      publicId,
    );

    entity.validateInvariants();

    return entity;
  }

  // ===========================================================================
  // Identity
  // ===========================================================================

  /**
   * Public identity of the Platform Owner record.
   */
  public override get publicId(): PlatformOwnerPublicId {
    return super.publicId;
  }

  /**
   * Internal identity of the Platform Owner record.
   */
  public override get id(): UniqueEntityId {
    return super.id;
  }

  // ===========================================================================
  // Owner Identity
  // ===========================================================================

  /**
   * Identity public ID of the designated Platform Owner.
   */
  public get ownerIdentityPublicId(): PlatformOwnerIdentityPublicId {
    return this.props.ownerIdentityPublicId;
  }

  /**
   * Determines whether the supplied Identity is the designated owner.
   */
  public belongsToIdentity(
    identityPublicId: PlatformOwnerIdentityPublicId,
  ): boolean {
    if (identityPublicId === undefined) {
      return false;
    }

    return this.props.ownerIdentityPublicId.equals(identityPublicId);
  }

  // ===========================================================================
  // Appointment
  // ===========================================================================

  /**
   * Date and time the Platform Owner was appointed.
   *
   * Returns a defensive copy.
   */
  public get appointedAt(): Date {
    return PlatformOwnerEntity.cloneDate(this.props.appointedAt);
  }

  /**
   * Identity public ID of the appointing actor.
   */
  public get appointedByIdentityPublicId():
    PlatformOwnerAppointedByPublicId | undefined {
    return this.props.appointedByIdentityPublicId;
  }

  /**
   * Determines whether the appointment was performed by an identified actor.
   */
  public hasAppointingActor(): boolean {
    return this.props.appointedByIdentityPublicId !== undefined;
  }

  // ===========================================================================
  // Version
  // ===========================================================================

  /**
   * Current ownership record version.
   */
  public get version(): number {
    return this.props.version;
  }

  /**
   * Increments the ownership record version.
   *
   * This method is intended for controlled aggregate lifecycle operations.
   */
  public incrementVersion(): void {
    this.props.version += 1;

    this.touch();
  }

  // ===========================================================================
  // Audit Timestamps
  // ===========================================================================

  /**
   * Platform Owner creation timestamp.
   *
   * Returns a defensive copy.
   */
  public get createdAt(): Date {
    return PlatformOwnerEntity.cloneDate(this.props.createdAt);
  }

  /**
   * Platform Owner last-update timestamp.
   *
   * Returns a defensive copy.
   */
  public get updatedAt(): Date {
    return PlatformOwnerEntity.cloneDate(this.props.updatedAt);
  }

  // ===========================================================================
  // Persistence
  // ===========================================================================

  /**
   * Updates the persistence timestamp.
   *
   * This is not an ownership lifecycle transition.
   */
  public setUpdatedAt(updatedAt: Date): void {
    PlatformOwnerEntity.ensureValidDate(updatedAt, 'updated date');

    const timestamp = PlatformOwnerEntity.cloneDate(updatedAt);

    if (timestamp.getTime() < this.props.createdAt.getTime()) {
      throw new PlatformOwnershipInvariantException(
        'Platform Owner updated date cannot be before creation date.',
      );
    }

    this.props.updatedAt = timestamp;
  }

  // ===========================================================================
  // Invariants
  // ===========================================================================

  /**
   * Validates all Platform Owner entity-level invariants.
   */
  private validateInvariants(): void {
    PlatformOwnerEntity.ensureOwnerIdentityPublicId(
      this.props.ownerIdentityPublicId,
    );

    PlatformOwnerEntity.ensureAppointedByIdentityPublicId(
      this.props.appointedByIdentityPublicId,
    );

    PlatformOwnerEntity.ensureValidDate(
      this.props.appointedAt,
      'appointment date',
    );

    PlatformOwnerEntity.ensureValidDate(this.props.createdAt, 'creation date');

    PlatformOwnerEntity.ensureValidDate(this.props.updatedAt, 'updated date');

    PlatformOwnerEntity.ensureValidVersion(this.props.version);

    if (this.props.appointedAt.getTime() < this.props.createdAt.getTime()) {
      throw new PlatformOwnershipInvariantException(
        'Platform Owner appointment date cannot be before creation date.',
      );
    }

    if (this.props.updatedAt.getTime() < this.props.createdAt.getTime()) {
      throw new PlatformOwnershipInvariantException(
        'Platform Owner updated date cannot be before creation date.',
      );
    }
  }

  // ===========================================================================
  // Value Object Guards
  // ===========================================================================

  private static ensureOwnerIdentityPublicId(
    identityPublicId: PlatformOwnerIdentityPublicId,
  ): void {
    if (!(identityPublicId instanceof PlatformOwnerIdentityPublicId)) {
      throw new PlatformOwnershipInvariantException(
        'Platform Owner Identity public ID is required.',
      );
    }
  }

  private static ensureAppointedByIdentityPublicId(
    identityPublicId: PlatformOwnerAppointedByPublicId | undefined,
  ): void {
    if (identityPublicId === undefined) {
      return;
    }

    if (!(identityPublicId instanceof PlatformOwnerAppointedByPublicId)) {
      throw new PlatformOwnershipInvariantException(
        'Platform Owner appointing Identity public ID is invalid.',
      );
    }
  }

  // ===========================================================================
  // Version Guards
  // ===========================================================================

  private static ensureValidVersion(version: number): void {
    if (!Number.isSafeInteger(version) || version < 1) {
      throw new PlatformOwnershipInvariantException(
        'Platform Owner version must be a positive safe integer.',
      );
    }
  }

  // ===========================================================================
  // Date Guards
  // ===========================================================================

  /**
   * Validates a Date.
   */
  private static ensureValidDate(value: Date, fieldName: string): void {
    if (!(value instanceof Date) || !Number.isFinite(value.getTime())) {
      throw new PlatformOwnershipInvariantException(
        `Platform Owner ${fieldName} must be a valid date.`,
      );
    }
  }

  // ===========================================================================
  // Date Clone
  // ===========================================================================

  /**
   * Creates a defensive Date copy.
   */
  private static cloneDate(value: Date): Date {
    PlatformOwnerEntity.ensureValidDate(value, 'date');

    return new Date(value.getTime());
  }
}
