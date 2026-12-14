// -----------------------------------------------------------------------------
// Platform Ownership Change Request — Entity
// -----------------------------------------------------------------------------
//
// Represents an exceptional request to change the designated SisiMove
// Platform Owner.
//
// Responsibilities:
//
// - Maintain the current owner identity snapshot.
// - Maintain the proposed owner identity.
// - Maintain the requesting actor identity.
// - Maintain the ownership change reason.
// - Manage the request review lifecycle.
// - Manage approval, rejection and cancellation.
// - Manage request expiration.
// - Track ownership transfer completion.
// - Maintain request metadata.
// - Maintain audit timestamps.
// - Enforce entity-level request lifecycle invariants.
//
// This entity does NOT:
//
// - perform ownership authorization;
// - change the designated Platform Owner independently;
// - execute ownership transfers;
// - access Prisma;
// - access repositories;
// - perform Identity database lookups;
// - manage administrator permissions;
// - execute ownership recovery workflows;
// - emit persistence or infrastructure events.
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

import { PlatformOwnershipChangeRequestAlreadyReviewedException } from '../exceptions/platform-ownership-change-request-already-reviewed.exception';

import { PlatformOwnershipChangeRequestExpiredException } from '../exceptions/platform-ownership-change-request-expired.exception';

import { PlatformOwnershipInvalidTransitionException } from '../exceptions/platform-ownership-invalid-transition.exception';

import { PlatformOwnershipInvariantException } from '../exceptions/platform-ownership-invariant.exception';

// -----------------------------------------------------------------------------
// Value Objects
// -----------------------------------------------------------------------------

import { PlatformOwnershipActorPublicId } from '../value-objects/platform-ownership-actor-public-id.vo';

import { PlatformOwnershipChangeRequestPublicId } from '../value-objects/platform-ownership-change-request-public-id.vo';

import { PlatformOwnershipChangeRequestStatus } from '../value-objects/platform-ownership-change-request-status.vo';

import { PlatformOwnerIdentityPublicId } from '../value-objects/platform-owner-identity-public-id.vo';

import { PlatformOwnershipReason } from '../value-objects/platform-ownership-reason.vo';

// =============================================================================
// Props
// =============================================================================

export interface PlatformOwnershipChangeRequestProps {
  currentOwnerIdentityPublicId: PlatformOwnerIdentityPublicId;
  proposedOwnerIdentityPublicId: PlatformOwnerIdentityPublicId;

  requestedByIdentityPublicId: PlatformOwnershipActorPublicId;
  reason: PlatformOwnershipReason;

  status: PlatformOwnershipChangeRequestStatus;

  reviewedByIdentityPublicId?: PlatformOwnershipActorPublicId | undefined;
  reviewedAt?: Date | undefined;
  rejectionReason?: string | undefined;

  expiresAt?: Date | undefined;
  completedAt?: Date | undefined;

  metadata?: Record<string, unknown> | undefined;

  createdAt: Date;
  updatedAt: Date;
}

// =============================================================================
// Entity
// =============================================================================

export class PlatformOwnershipChangeRequestEntity extends Entity<
  PlatformOwnershipChangeRequestProps,
  PlatformOwnershipChangeRequestPublicId
> {
  // ===========================================================================
  // Constructor
  // ===========================================================================

  public constructor(
    props: PlatformOwnershipChangeRequestProps,
    id?: UniqueEntityId,
    publicId?: PlatformOwnershipChangeRequestPublicId,
  ) {
    super(props, id, publicId);
  }

  // ===========================================================================
  // Factory
  // ===========================================================================

  /**
   * Creates a new ownership change request.
   *
   * Newly created requests always begin with PENDING status.
   *
   * Request creation does not authorize or execute an ownership transfer.
   */
  public static create(
    currentOwnerIdentityPublicId: PlatformOwnerIdentityPublicId,
    proposedOwnerIdentityPublicId: PlatformOwnerIdentityPublicId,
    requestedByIdentityPublicId: PlatformOwnershipActorPublicId,
    reason: PlatformOwnershipReason,
    expiresAt?: Date,
    metadata?: Record<string, unknown>,
    createdAt: Date = new Date(),
  ): PlatformOwnershipChangeRequestEntity {
    PlatformOwnershipChangeRequestEntity.ensureIdentityPublicId(
      currentOwnerIdentityPublicId,
      'current owner Identity public ID',
    );

    PlatformOwnershipChangeRequestEntity.ensureIdentityPublicId(
      proposedOwnerIdentityPublicId,
      'proposed owner Identity public ID',
    );

    PlatformOwnershipChangeRequestEntity.ensureActorPublicId(
      requestedByIdentityPublicId,
    );

    PlatformOwnershipChangeRequestEntity.ensureReason(reason);

    PlatformOwnershipChangeRequestEntity.ensureValidDate(
      createdAt,
      'creation date',
    );

    if (currentOwnerIdentityPublicId.equals(proposedOwnerIdentityPublicId)) {
      throw new PlatformOwnershipInvariantException(
        'The proposed owner must be different from the current owner.',
      );
    }

    if (expiresAt !== undefined) {
      PlatformOwnershipChangeRequestEntity.ensureValidDate(
        expiresAt,
        'expiration date',
      );

      if (expiresAt.getTime() <= createdAt.getTime()) {
        throw new PlatformOwnershipInvariantException(
          'Ownership change request expiration date must be later than creation date.',
        );
      }
    }

    PlatformOwnershipChangeRequestEntity.ensureMetadata(metadata);

    const timestamp = PlatformOwnershipChangeRequestEntity.cloneDate(createdAt);

    const entity = new PlatformOwnershipChangeRequestEntity(
      {
        currentOwnerIdentityPublicId,

        proposedOwnerIdentityPublicId,

        requestedByIdentityPublicId,

        reason,

        status: PlatformOwnershipChangeRequestStatus.create('PENDING'),

        reviewedByIdentityPublicId: undefined,

        reviewedAt: undefined,

        rejectionReason: undefined,

        expiresAt:
          expiresAt !== undefined
            ? PlatformOwnershipChangeRequestEntity.cloneDate(expiresAt)
            : undefined,

        completedAt: undefined,

        metadata: metadata !== undefined ? { ...metadata } : undefined,

        createdAt: PlatformOwnershipChangeRequestEntity.cloneDate(timestamp),

        updatedAt: PlatformOwnershipChangeRequestEntity.cloneDate(timestamp),
      },

      new UniqueEntityId(),

      new PlatformOwnershipChangeRequestPublicId(),
    );

    entity.validateInvariants();

    return entity;
  }

  // ===========================================================================
  // Rehydration
  // ===========================================================================

  /**
   * Rehydrates a persisted ownership change request.
   *
   * Rehydration does not execute lifecycle transitions or ownership transfers.
   */
  public static rehydrate(
    props: PlatformOwnershipChangeRequestProps,
    id: UniqueEntityId,
    publicId: PlatformOwnershipChangeRequestPublicId,
  ): PlatformOwnershipChangeRequestEntity {
    if (props === undefined) {
      throw new PlatformOwnershipInvariantException(
        'Ownership change request properties are required for rehydration.',
      );
    }

    if (!(id instanceof UniqueEntityId)) {
      throw new PlatformOwnershipInvariantException(
        'Ownership change request internal identity is required for rehydration.',
      );
    }

    if (!(publicId instanceof PlatformOwnershipChangeRequestPublicId)) {
      throw new PlatformOwnershipInvariantException(
        'Ownership change request public identity is required for rehydration.',
      );
    }

    PlatformOwnershipChangeRequestEntity.ensureProps(props);

    const entity = new PlatformOwnershipChangeRequestEntity(
      {
        currentOwnerIdentityPublicId: props.currentOwnerIdentityPublicId,

        proposedOwnerIdentityPublicId: props.proposedOwnerIdentityPublicId,

        requestedByIdentityPublicId: props.requestedByIdentityPublicId,

        reason: props.reason,

        status: props.status,

        reviewedByIdentityPublicId: props.reviewedByIdentityPublicId,

        reviewedAt:
          props.reviewedAt !== undefined
            ? PlatformOwnershipChangeRequestEntity.cloneDate(props.reviewedAt)
            : undefined,

        rejectionReason: props.rejectionReason,

        expiresAt:
          props.expiresAt !== undefined
            ? PlatformOwnershipChangeRequestEntity.cloneDate(props.expiresAt)
            : undefined,

        completedAt:
          props.completedAt !== undefined
            ? PlatformOwnershipChangeRequestEntity.cloneDate(props.completedAt)
            : undefined,

        metadata:
          props.metadata !== undefined ? { ...props.metadata } : undefined,

        createdAt: PlatformOwnershipChangeRequestEntity.cloneDate(
          props.createdAt,
        ),

        updatedAt: PlatformOwnershipChangeRequestEntity.cloneDate(
          props.updatedAt,
        ),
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
   * Public identity of the ownership change request.
   */
  public override get publicId(): PlatformOwnershipChangeRequestPublicId {
    return super.publicId;
  }

  /**
   * Internal identity of the ownership change request.
   */
  public override get id(): UniqueEntityId {
    return super.id;
  }

  // ===========================================================================
  // Ownership Snapshots
  // ===========================================================================

  /**
   * Identity public ID of the current owner at request creation time.
   */
  public get currentOwnerIdentityPublicId(): PlatformOwnerIdentityPublicId {
    return this.props.currentOwnerIdentityPublicId;
  }

  /**
   * Identity public ID of the proposed replacement owner.
   */
  public get proposedOwnerIdentityPublicId(): PlatformOwnerIdentityPublicId {
    return this.props.proposedOwnerIdentityPublicId;
  }

  /**
   * Determines whether the supplied Identity is the proposed owner.
   */
  public proposesIdentity(
    identityPublicId: PlatformOwnerIdentityPublicId,
  ): boolean {
    if (!(identityPublicId instanceof PlatformOwnerIdentityPublicId)) {
      return false;
    }

    return this.props.proposedOwnerIdentityPublicId.equals(identityPublicId);
  }

  // ===========================================================================
  // Request Information
  // ===========================================================================

  /**
   * Identity public ID of the actor who initiated the request.
   */
  public get requestedByIdentityPublicId(): PlatformOwnershipActorPublicId {
    return this.props.requestedByIdentityPublicId;
  }

  /**
   * Reason for requesting the ownership change.
   */
  public get reason(): PlatformOwnershipReason {
    return this.props.reason;
  }

  /**
   * Additional request metadata.
   *
   * Returns a shallow defensive copy.
   */
  public get metadata(): Record<string, unknown> | undefined {
    return this.props.metadata !== undefined
      ? { ...this.props.metadata }
      : undefined;
  }

  // ===========================================================================
  // Status
  // ===========================================================================

  /**
   * Current ownership change request status.
   */
  public get status(): PlatformOwnershipChangeRequestStatus {
    return this.props.status;
  }

  /**
   * Determines whether the request is pending.
   */
  public get isPending(): boolean {
    return this.props.status.isPending();
  }

  /**
   * Determines whether the request has been approved.
   */
  public get isApproved(): boolean {
    return this.props.status.isApproved();
  }

  /**
   * Determines whether the request has been rejected.
   */
  public get isRejected(): boolean {
    return this.props.status.isRejected();
  }

  /**
   * Determines whether the request has been cancelled.
   */
  public get isCancelled(): boolean {
    return this.props.status.isCancelled();
  }

  /**
   * Determines whether the request has expired.
   */
  public get isExpired(): boolean {
    return this.props.status.isExpired();
  }

  /**
   * Determines whether the request has been completed.
   */
  public get isCompleted(): boolean {
    return this.props.status.isCompleted();
  }

  /**
   * Determines whether the request is in a terminal state.
   */
  public get isTerminal(): boolean {
    return this.props.status.isTerminal();
  }

  // ===========================================================================
  // Review
  // ===========================================================================

  /**
   * Identity public ID of the reviewing actor.
   */
  public get reviewedByIdentityPublicId():
    PlatformOwnershipActorPublicId | undefined {
    return this.props.reviewedByIdentityPublicId;
  }

  /**
   * Date and time the request was reviewed.
   *
   * Returns a defensive copy.
   */
  public get reviewedAt(): Date | undefined {
    return this.props.reviewedAt !== undefined
      ? PlatformOwnershipChangeRequestEntity.cloneDate(this.props.reviewedAt)
      : undefined;
  }

  /**
   * Determines whether the request has review information.
   */
  public hasReviewInformation(): boolean {
    return (
      this.props.reviewedByIdentityPublicId !== undefined &&
      this.props.reviewedAt !== undefined
    );
  }

  /**
   * Rejection explanation.
   */
  public get rejectionReason(): string | undefined {
    return this.props.rejectionReason;
  }

  // ===========================================================================
  // Expiration
  // ===========================================================================

  /**
   * Request expiration date.
   *
   * Returns a defensive copy.
   */
  public get expiresAt(): Date | undefined {
    return this.props.expiresAt !== undefined
      ? PlatformOwnershipChangeRequestEntity.cloneDate(this.props.expiresAt)
      : undefined;
  }

  /**
   * Determines whether an expiration date has been configured.
   */
  public hasExpirationDate(): boolean {
    return this.props.expiresAt !== undefined;
  }

  /**
   * Determines whether the request has reached its expiration time.
   */
  public hasExpired(now: Date = new Date()): boolean {
    PlatformOwnershipChangeRequestEntity.ensureValidDate(
      now,
      'expiration evaluation date',
    );

    if (this.props.expiresAt === undefined) {
      return false;
    }

    return now.getTime() >= this.props.expiresAt.getTime();
  }

  // ===========================================================================
  // Completion
  // ===========================================================================

  /**
   * Ownership transfer completion timestamp.
   *
   * Returns a defensive copy.
   */
  public get completedAt(): Date | undefined {
    return this.props.completedAt !== undefined
      ? PlatformOwnershipChangeRequestEntity.cloneDate(this.props.completedAt)
      : undefined;
  }

  // ===========================================================================
  // Domain Behavior — Approval
  // ===========================================================================

  /**
   * Approves a pending ownership change request.
   *
   * Approval does not execute the ownership transfer.
   */
  public approve(
    reviewedByIdentityPublicId: PlatformOwnershipActorPublicId,
    reviewedAt: Date = new Date(),
  ): void {
    this.ensureCanBeReviewed(reviewedAt);

    PlatformOwnershipChangeRequestEntity.ensureActorPublicId(
      reviewedByIdentityPublicId,
    );

    if (!this.props.status.canApprove()) {
      throw new PlatformOwnershipInvalidTransitionException(
        `Cannot approve an ownership change request with status ${this.props.status.value}.`,
      );
    }

    this.props.status = PlatformOwnershipChangeRequestStatus.create('APPROVED');

    this.props.reviewedByIdentityPublicId = reviewedByIdentityPublicId;

    this.props.reviewedAt =
      PlatformOwnershipChangeRequestEntity.cloneDate(reviewedAt);

    this.touch();
  }

  // ===========================================================================
  // Domain Behavior — Rejection
  // ===========================================================================

  /**
   * Rejects a pending ownership change request.
   *
   * A rejection reason is mandatory.
   */
  public reject(
    reviewedByIdentityPublicId: PlatformOwnershipActorPublicId,
    rejectionReason: string,
    reviewedAt: Date = new Date(),
  ): void {
    this.ensureCanBeReviewed(reviewedAt);

    PlatformOwnershipChangeRequestEntity.ensureActorPublicId(
      reviewedByIdentityPublicId,
    );

    const normalizedReason = rejectionReason?.trim();

    if (!normalizedReason || normalizedReason.length > 1000) {
      throw new PlatformOwnershipInvariantException(
        'Ownership change request rejection reason is required and must not exceed 1000 characters.',
      );
    }

    if (!this.props.status.canReject()) {
      throw new PlatformOwnershipInvalidTransitionException(
        `Cannot reject an ownership change request with status ${this.props.status.value}.`,
      );
    }

    this.props.status = PlatformOwnershipChangeRequestStatus.create('REJECTED');

    this.props.reviewedByIdentityPublicId = reviewedByIdentityPublicId;

    this.props.reviewedAt =
      PlatformOwnershipChangeRequestEntity.cloneDate(reviewedAt);

    this.props.rejectionReason = normalizedReason;

    this.touch();
  }

  // ===========================================================================
  // Domain Behavior — Cancellation
  // ===========================================================================

  /**
   * Cancels a pending ownership change request.
   *
   * Cancellation does not alter the designated Platform Owner.
   */
  public cancel(): void {
    if (!this.props.status.canCancel()) {
      throw new PlatformOwnershipInvalidTransitionException(
        `Cannot cancel an ownership change request with status ${this.props.status.value}.`,
      );
    }

    this.props.status =
      PlatformOwnershipChangeRequestStatus.create('CANCELLED');

    this.touch();
  }

  // ===========================================================================
  // Domain Behavior — Expiration
  // ===========================================================================

  /**
   * Expires an ownership change request whose expiration time has passed.
   *
   * Both PENDING and APPROVED requests may expire.
   */
  public expire(now: Date = new Date()): void {
    PlatformOwnershipChangeRequestEntity.ensureValidDate(
      now,
      'expiration evaluation date',
    );

    if (!this.props.status.canExpire()) {
      throw new PlatformOwnershipInvalidTransitionException(
        `Cannot expire an ownership change request with status ${this.props.status.value}.`,
      );
    }

    if (
      this.props.expiresAt === undefined ||
      now.getTime() < this.props.expiresAt.getTime()
    ) {
      throw new PlatformOwnershipInvariantException(
        'Ownership change request has not reached its expiration time.',
      );
    }

    this.props.status = PlatformOwnershipChangeRequestStatus.create('EXPIRED');

    this.touch();
  }

  // ===========================================================================
  // Domain Behavior — Completion
  // ===========================================================================

  /**
   * Marks an approved ownership change request as completed.
   *
   * The aggregate/application workflow must first perform and verify
   * the actual ownership transfer within its protected transaction.
   *
   * This method only records the completed request lifecycle state.
   */
  public complete(completedAt: Date = new Date()): void {
    PlatformOwnershipChangeRequestEntity.ensureValidDate(
      completedAt,
      'completion date',
    );

    if (!this.props.status.canComplete()) {
      throw new PlatformOwnershipInvalidTransitionException(
        `Cannot complete an ownership change request with status ${this.props.status.value}.`,
      );
    }

    if (!this.hasReviewInformation()) {
      throw new PlatformOwnershipInvariantException(
        'An approved ownership change request must contain review information before completion.',
      );
    }

    if (
      this.props.expiresAt !== undefined &&
      completedAt.getTime() >= this.props.expiresAt.getTime()
    ) {
      throw new PlatformOwnershipChangeRequestExpiredException(
        'The approved ownership change request has expired.',
      );
    }

    if (completedAt.getTime() < this.props.reviewedAt!.getTime()) {
      throw new PlatformOwnershipInvariantException(
        'Ownership transfer completion date cannot be before the review date.',
      );
    }

    this.props.status =
      PlatformOwnershipChangeRequestStatus.create('COMPLETED');

    this.props.completedAt =
      PlatformOwnershipChangeRequestEntity.cloneDate(completedAt);

    this.touch();
  }

  // ===========================================================================
  // Timestamps
  // ===========================================================================

  /**
   * Date and time the ownership change request was created.
   *
   * Returns a defensive copy.
   */
  public get createdAt(): Date {
    return PlatformOwnershipChangeRequestEntity.cloneDate(this.props.createdAt);
  }

  /**
   * Date and time the ownership change request was last updated.
   *
   * Returns a defensive copy.
   */
  public get updatedAt(): Date {
    return PlatformOwnershipChangeRequestEntity.cloneDate(this.props.updatedAt);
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
    PlatformOwnershipChangeRequestEntity.ensureValidDate(
      updatedAt,
      'updated date',
    );

    const timestamp = PlatformOwnershipChangeRequestEntity.cloneDate(updatedAt);

    if (timestamp.getTime() < this.props.createdAt.getTime()) {
      throw new PlatformOwnershipInvariantException(
        'Ownership change request updated date cannot be before creation date.',
      );
    }

    this.props.updatedAt = timestamp;
  }

  // ===========================================================================
  // Invariants
  // ===========================================================================

  /**
   * Validates all ownership change request entity-level invariants.
   */
  private validateInvariants(): void {
    PlatformOwnershipChangeRequestEntity.ensureProps(this.props);
  }

  // ===========================================================================
  // Props Guards
  // ===========================================================================

  private static ensureProps(props: PlatformOwnershipChangeRequestProps): void {
    if (props === undefined || props === null) {
      throw new PlatformOwnershipInvariantException(
        'Ownership change request properties are required.',
      );
    }

    this.ensureIdentityPublicId(
      props.currentOwnerIdentityPublicId,
      'current owner Identity public ID',
    );

    this.ensureIdentityPublicId(
      props.proposedOwnerIdentityPublicId,
      'proposed owner Identity public ID',
    );

    this.ensureActorPublicId(props.requestedByIdentityPublicId);

    this.ensureReason(props.reason);

    this.ensureValidStatus(props.status);

    this.ensureValidDate(props.createdAt, 'creation date');

    this.ensureValidDate(props.updatedAt, 'updated date');

    if (
      props.currentOwnerIdentityPublicId.equals(
        props.proposedOwnerIdentityPublicId,
      )
    ) {
      throw new PlatformOwnershipInvariantException(
        'The proposed owner must be different from the current owner.',
      );
    }

    if (props.updatedAt.getTime() < props.createdAt.getTime()) {
      throw new PlatformOwnershipInvariantException(
        'Ownership change request updated date cannot be before creation date.',
      );
    }

    this.ensureReviewInformation(props);

    this.ensureRejectionReason(props);

    this.ensureExpiration(props);

    this.ensureCompletion(props);

    this.ensureMetadata(props.metadata);
  }

  // ===========================================================================
  // Value Object Guards
  // ===========================================================================

  private static ensureIdentityPublicId(
    identityPublicId: unknown,
    fieldName: string,
  ): void {
    if (!(identityPublicId instanceof PlatformOwnerIdentityPublicId)) {
      throw new PlatformOwnershipInvariantException(
        `Ownership change request ${fieldName} is invalid.`,
      );
    }
  }

  private static ensureActorPublicId(identityPublicId: unknown): void {
    if (!(identityPublicId instanceof PlatformOwnershipActorPublicId)) {
      throw new PlatformOwnershipInvariantException(
        'Ownership change request actor Identity public ID is invalid.',
      );
    }
  }

  private static ensureReason(value: unknown): void {
    if (!(value instanceof PlatformOwnershipReason)) {
      throw new PlatformOwnershipInvariantException(
        'Ownership change request reason is invalid.',
      );
    }
  }

  private static ensureValidStatus(value: unknown): void {
    if (!(value instanceof PlatformOwnershipChangeRequestStatus)) {
      throw new PlatformOwnershipInvariantException(
        'Ownership change request status is invalid.',
      );
    }
  }

  // ===========================================================================
  // Review Guards
  // ===========================================================================

  private static ensureReviewInformation(
    props: PlatformOwnershipChangeRequestProps,
  ): void {
    const hasReviewer = props.reviewedByIdentityPublicId !== undefined;

    const hasReviewDate = props.reviewedAt !== undefined;

    if (hasReviewer !== hasReviewDate) {
      throw new PlatformOwnershipInvariantException(
        'Ownership change request reviewing actor and review date must either both be present or both be absent.',
      );
    }

    if (hasReviewer) {
      this.ensureActorPublicId(props.reviewedByIdentityPublicId);
    }

    if (props.reviewedAt !== undefined) {
      this.ensureValidDate(props.reviewedAt, 'review date');

      if (props.reviewedAt.getTime() < props.createdAt.getTime()) {
        throw new PlatformOwnershipInvariantException(
          'Ownership change request review date cannot be before creation date.',
        );
      }
    }

    if (
      (props.status.isApproved() ||
        props.status.isRejected() ||
        props.status.isCompleted()) &&
      (!hasReviewer || !hasReviewDate)
    ) {
      throw new PlatformOwnershipInvariantException(
        'Approved, rejected and completed ownership change requests must contain review information.',
      );
    }
  }

  // ===========================================================================
  // Rejection Guards
  // ===========================================================================

  private static ensureRejectionReason(
    props: PlatformOwnershipChangeRequestProps,
  ): void {
    if (props.status.isRejected()) {
      const rejectionReason = props.rejectionReason?.trim();

      if (!rejectionReason || rejectionReason.length > 1000) {
        throw new PlatformOwnershipInvariantException(
          'Rejected ownership change requests must contain a valid rejection reason.',
        );
      }

      return;
    }

    if (props.rejectionReason !== undefined) {
      throw new PlatformOwnershipInvariantException(
        'A rejection reason can only exist on a rejected ownership change request.',
      );
    }
  }

  // ===========================================================================
  // Expiration Guards
  // ===========================================================================

  private static ensureExpiration(
    props: PlatformOwnershipChangeRequestProps,
  ): void {
    if (props.expiresAt === undefined) {
      return;
    }

    this.ensureValidDate(props.expiresAt, 'expiration date');

    if (props.expiresAt.getTime() <= props.createdAt.getTime()) {
      throw new PlatformOwnershipInvariantException(
        'Ownership change request expiration date must be later than creation date.',
      );
    }
  }

  // ===========================================================================
  // Completion Guards
  // ===========================================================================

  private static ensureCompletion(
    props: PlatformOwnershipChangeRequestProps,
  ): void {
    if (props.status.isCompleted() && props.completedAt === undefined) {
      throw new PlatformOwnershipInvariantException(
        'Completed ownership change requests must contain a completion date.',
      );
    }

    if (!props.status.isCompleted() && props.completedAt !== undefined) {
      throw new PlatformOwnershipInvariantException(
        'A completion date can only exist on a completed ownership change request.',
      );
    }

    if (props.completedAt === undefined) {
      return;
    }

    this.ensureValidDate(props.completedAt, 'completion date');

    if (props.completedAt.getTime() < props.createdAt.getTime()) {
      throw new PlatformOwnershipInvariantException(
        'Ownership change request completion date cannot be before creation date.',
      );
    }

    if (
      props.reviewedAt !== undefined &&
      props.completedAt.getTime() < props.reviewedAt.getTime()
    ) {
      throw new PlatformOwnershipInvariantException(
        'Ownership change request completion date cannot be before review date.',
      );
    }
  }

  // ===========================================================================
  // Metadata Guards
  // ===========================================================================

  private static ensureMetadata(value: unknown): void {
    if (
      value !== undefined &&
      (typeof value !== 'object' || value === null || Array.isArray(value))
    ) {
      throw new PlatformOwnershipInvariantException(
        'Ownership change request metadata must be an object.',
      );
    }
  }

  // ===========================================================================
  // Review Transition Guards
  // ===========================================================================

  /**
   * Ensures that a request can enter a review transition.
   */
  private ensureCanBeReviewed(reviewedAt: Date): void {
    PlatformOwnershipChangeRequestEntity.ensureValidDate(
      reviewedAt,
      'review date',
    );

    if (
      this.props.reviewedAt !== undefined ||
      this.props.reviewedByIdentityPublicId !== undefined
    ) {
      throw new PlatformOwnershipChangeRequestAlreadyReviewedException(
        'The ownership change request has already been reviewed.',
      );
    }

    if (
      this.props.expiresAt !== undefined &&
      reviewedAt.getTime() >= this.props.expiresAt.getTime()
    ) {
      throw new PlatformOwnershipChangeRequestExpiredException(
        'The ownership change request has expired.',
      );
    }

    if (reviewedAt.getTime() < this.props.createdAt.getTime()) {
      throw new PlatformOwnershipInvariantException(
        'Ownership change request review date cannot be before creation date.',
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
        `Ownership change request ${fieldName} must be a valid date.`,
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
    PlatformOwnershipChangeRequestEntity.ensureValidDate(value, 'date');

    return new Date(value.getTime());
  }
}
