// -----------------------------------------------------------------------------
// Verification Request — Domain Entity
// -----------------------------------------------------------------------------
//
// Domain entity representing a single verification request.
//
// Aggregate:
//
// VerificationAggregate
// └── VerificationEntity
//     └── VerificationRequestEntity
//
// Responsibilities:
//
// - represent one verification evidence request;
// - maintain the request lifecycle;
// - enforce request-level invariants;
// - maintain reviewer and review information;
// - maintain the submitted verification asset reference;
// - expose immutable/read-safe domain state;
// - protect mutable values such as Date and metadata.
//
// Replacement policy:
//
// - Every replacement submission creates a NEW VerificationRequestEntity.
// - Previously approved requests remain APPROVED.
// - Previously rejected requests remain REJECTED.
// - A replacement request starts as PENDING.
// - A replacement request is reviewed independently.
// - Approval of a replacement does not mutate historical requests.
//
// This entity does NOT:
//
// - approve the overall Verification aggregate;
// - change VerificationLevel;
// - mark profilePhotoVerified;
// - mark governmentIdVerified;
// - mark driverLicenseVerified;
// - access Prisma;
// - resolve database IDs;
// - perform authorization;
// - perform asset validation;
// - perform identity validation.
//
// The Verification aggregate owns the overall verification state.
// This entity owns only the lifecycle of the individual request.
//
// -----------------------------------------------------------------------------
//
// Frozen persistence mapping:
//
// VerificationRequest
// ├── id
// ├── publicId
// ├── verificationId
// ├── type
// ├── status
// ├── assetId
// ├── submittedAt
// ├── reviewedAt
// ├── reviewedById
// ├── rejectionReason
// ├── metadata
// ├── createdAt
// └── updatedAt
//
// -----------------------------------------------------------------------------

// -----------------------------------------------------------------------------
// Foundation
// -----------------------------------------------------------------------------

import { Entity } from '../../../../foundation/kernel/domain/entity';

import type { UniqueEntityId } from '../../../../foundation/kernel/domain/unique-entity-id';

// -----------------------------------------------------------------------------
// Domain Exceptions
// -----------------------------------------------------------------------------

import { VerificationRequestInvalidStatusException } from '../exceptions/verification-request-invalid-status.exception';

// -----------------------------------------------------------------------------
// Domain Value Objects
// -----------------------------------------------------------------------------

import { VerificationRequestPublicId } from '../value-objects/verification-request-public-id.vo';

import type { VerificationPublicId } from '../value-objects/verification-public-id.vo';

import type { IdentityPublicId } from '../value-objects/identity-public-id.vo';

import type { VerificationRequestType } from '../value-objects/verification-request-type.vo';

import { VerificationRequestStatus } from '../value-objects/verification-request-status.vo';

import type { VerificationRequestAssetPublicId } from '../value-objects/verification-request-asset-public-id.vo';

// =============================================================================
// PROPERTIES
// =============================================================================

export interface VerificationRequestProps {
  /**
   * Public identity of this verification request.
   */
  publicId: VerificationRequestPublicId;

  /**
   * Public identity of the owning Verification aggregate.
   */
  verificationPublicId: VerificationPublicId;

  /**
   * Type of verification evidence being requested.
   */
  type: VerificationRequestType;

  /**
   * Current request lifecycle status.
   */
  status: VerificationRequestStatus;

  /**
   * Public identity of the submitted asset.
   */
  assetPublicId: VerificationRequestAssetPublicId;

  /**
   * Time at which the request was submitted.
   */
  submittedAt: Date;

  /**
   * Time at which the request was reviewed.
   */
  reviewedAt?: Date;

  /**
   * Public identity of the reviewer.
   */
  reviewedByPublicId?: IdentityPublicId;

  /**
   * Reason supplied when the request is rejected.
   */
  rejectionReason?: string;

  /**
   * Optional request metadata.
   */
  metadata?: Record<string, unknown>;

  /**
   * Domain creation timestamp.
   */
  createdAt: Date;

  /**
   * Domain update timestamp.
   */
  updatedAt: Date;
}

// =============================================================================
// CREATION PROPERTIES
// =============================================================================

export interface CreateVerificationRequestProps {
  /**
   * Optional externally supplied public ID.
   *
   * Normally generated by the entity.
   */
  publicId?: VerificationRequestPublicId;

  /**
   * Public identity of the owning Verification aggregate.
   */
  verificationPublicId: VerificationPublicId;

  /**
   * Requested verification evidence type.
   */
  type: VerificationRequestType;

  /**
   * Public identity of the submitted asset.
   */
  assetPublicId: VerificationRequestAssetPublicId;

  /**
   * Optional request metadata.
   */
  metadata?: Record<string, unknown>;

  /**
   * Optional submission timestamp.
   *
   * Defaults to now.
   */
  submittedAt?: Date;

  /**
   * Optional creation timestamp.
   *
   * Defaults to submittedAt.
   */
  createdAt?: Date;

  /**
   * Optional update timestamp.
   *
   * Defaults to createdAt.
   */
  updatedAt?: Date;
}

// =============================================================================
// VALIDATION PROPERTIES
// =============================================================================

interface VerificationRequestValidationProps {
  verificationPublicId: VerificationPublicId;

  type: VerificationRequestType;

  assetPublicId: VerificationRequestAssetPublicId;

  status: VerificationRequestStatus;

  submittedAt: Date;

  reviewedAt: Date | undefined;

  reviewedByPublicId: IdentityPublicId | undefined;

  rejectionReason: string | undefined;

  metadata: Record<string, unknown> | undefined;

  createdAt: Date;

  updatedAt: Date;
}

// =============================================================================
// ENTITY
// =============================================================================

export class VerificationRequestEntity extends Entity<
  VerificationRequestProps,
  VerificationRequestPublicId
> {
  // ===========================================================================
  // CONSTRUCTOR
  // ===========================================================================

  private constructor(
    props: VerificationRequestProps,
    id?: UniqueEntityId,
    publicId?: VerificationRequestPublicId,
  ) {
    super(props, id, publicId);
  }

  // ===========================================================================
  // FACTORY — CREATE
  // ===========================================================================

  public static create(
    props: CreateVerificationRequestProps,
  ): VerificationRequestEntity {
    if (props === undefined) {
      throw new VerificationRequestInvalidStatusException(
        'Verification request creation properties are required.',
      );
    }

    if (props.verificationPublicId === undefined) {
      throw new VerificationRequestInvalidStatusException(
        'Verification request parent verification public ID is required.',
      );
    }

    if (props.type === undefined) {
      throw new VerificationRequestInvalidStatusException(
        'Verification request type is required.',
      );
    }

    if (props.assetPublicId === undefined) {
      throw new VerificationRequestInvalidStatusException(
        'Verification request asset public ID is required.',
      );
    }

    const now = new Date();

    const publicId = props.publicId ?? new VerificationRequestPublicId();

    const status = VerificationRequestStatus.create('PENDING');

    const submittedAt = VerificationRequestEntity.cloneDate(
      props.submittedAt ?? now,
    );

    const createdAt = VerificationRequestEntity.cloneDate(
      props.createdAt ?? submittedAt,
    );

    const updatedAt = VerificationRequestEntity.cloneDate(
      props.updatedAt ?? createdAt,
    );

    const metadata =
      props.metadata !== undefined
        ? VerificationRequestEntity.cloneMetadata(props.metadata)
        : undefined;

    VerificationRequestEntity.validateState({
      verificationPublicId: props.verificationPublicId,
      type: props.type,
      assetPublicId: props.assetPublicId,
      status,
      submittedAt,
      reviewedAt: undefined,
      reviewedByPublicId: undefined,
      rejectionReason: undefined,
      metadata,
      createdAt,
      updatedAt,
    });

    return new VerificationRequestEntity(
      {
        publicId,
        verificationPublicId: props.verificationPublicId,
        type: props.type,
        status,
        assetPublicId: props.assetPublicId,
        submittedAt,
        ...(metadata !== undefined ? { metadata } : {}),
        createdAt,
        updatedAt,
      },
      undefined,
      publicId,
    );
  }

  // ===========================================================================
  // FACTORY — REHYDRATE
  // ===========================================================================

  public static rehydrate(
    props: VerificationRequestProps,
    id: UniqueEntityId,
    publicId: VerificationRequestPublicId,
  ): VerificationRequestEntity {
    if (props === undefined) {
      throw new VerificationRequestInvalidStatusException(
        'Verification request rehydration properties are required.',
      );
    }

    if (id === undefined) {
      throw new VerificationRequestInvalidStatusException(
        'Verification request internal identity is required for rehydration.',
      );
    }

    if (publicId === undefined) {
      throw new VerificationRequestInvalidStatusException(
        'Verification request public identity is required for rehydration.',
      );
    }

    if (props.verificationPublicId === undefined) {
      throw new VerificationRequestInvalidStatusException(
        'Verification request parent verification public ID is required for rehydration.',
      );
    }

    if (props.type === undefined) {
      throw new VerificationRequestInvalidStatusException(
        'Verification request type is required for rehydration.',
      );
    }

    if (props.assetPublicId === undefined) {
      throw new VerificationRequestInvalidStatusException(
        'Verification request asset public ID is required for rehydration.',
      );
    }

    if (props.status === undefined) {
      throw new VerificationRequestInvalidStatusException(
        'Verification request status is required for rehydration.',
      );
    }

    const submittedAt = VerificationRequestEntity.cloneDate(props.submittedAt);

    const reviewedAt =
      props.reviewedAt !== undefined
        ? VerificationRequestEntity.cloneDate(props.reviewedAt)
        : undefined;

    const reviewedByPublicId = props.reviewedByPublicId;

    const rejectionReason =
      props.rejectionReason !== undefined
        ? VerificationRequestEntity.normalizeReason(props.rejectionReason)
        : undefined;

    const metadata =
      props.metadata !== undefined
        ? VerificationRequestEntity.cloneMetadata(props.metadata)
        : undefined;

    const createdAt = VerificationRequestEntity.cloneDate(props.createdAt);

    const updatedAt = VerificationRequestEntity.cloneDate(props.updatedAt);

    VerificationRequestEntity.validateState({
      verificationPublicId: props.verificationPublicId,
      type: props.type,
      assetPublicId: props.assetPublicId,
      status: props.status,
      submittedAt,
      reviewedAt,
      reviewedByPublicId,
      rejectionReason,
      metadata,
      createdAt,
      updatedAt,
    });

    return new VerificationRequestEntity(
      {
        publicId,
        verificationPublicId: props.verificationPublicId,
        type: props.type,
        status: props.status,
        assetPublicId: props.assetPublicId,
        submittedAt,

        ...(reviewedAt !== undefined ? { reviewedAt } : {}),

        ...(reviewedByPublicId !== undefined ? { reviewedByPublicId } : {}),

        ...(rejectionReason !== undefined ? { rejectionReason } : {}),

        ...(metadata !== undefined ? { metadata } : {}),

        createdAt,
        updatedAt,
      },
      id,
      publicId,
    );
  }

  // ===========================================================================
  // IDENTITY
  // ===========================================================================

  public override get publicId(): VerificationRequestPublicId {
    return this.props.publicId;
  }

  // ===========================================================================
  // PARENT VERIFICATION
  // ===========================================================================

  public get verificationPublicId(): VerificationPublicId {
    return this.props.verificationPublicId;
  }

  // ===========================================================================
  // TYPE
  // ===========================================================================

  public get type(): VerificationRequestType {
    return this.props.type;
  }

  // ===========================================================================
  // ASSET
  // ===========================================================================

  public get assetPublicId(): VerificationRequestAssetPublicId {
    return this.props.assetPublicId;
  }

  // ===========================================================================
  // STATUS
  // ===========================================================================

  public get status(): VerificationRequestStatus {
    return this.props.status;
  }

  public isPending(): boolean {
    return this.props.status.isPending();
  }

  public isApproved(): boolean {
    return this.props.status.isApproved();
  }

  public isRejected(): boolean {
    return this.props.status.isRejected();
  }

  public isCancelled(): boolean {
    return this.props.status.isCancelled();
  }

  public isReviewed(): boolean {
    return this.isApproved() || this.isRejected();
  }

  public isTerminal(): boolean {
    return this.props.status.isTerminal();
  }

  // ===========================================================================
  // SUBMISSION
  // ===========================================================================

  public submittedAt(): Date {
    return VerificationRequestEntity.cloneDate(this.props.submittedAt);
  }

  // ===========================================================================
  // REVIEW
  // ===========================================================================

  public get reviewedAt(): Date | undefined {
    return this.props.reviewedAt !== undefined
      ? VerificationRequestEntity.cloneDate(this.props.reviewedAt)
      : undefined;
  }

  public get reviewedByPublicId(): IdentityPublicId | undefined {
    return this.props.reviewedByPublicId;
  }

  public get rejectionReason(): string | undefined {
    return this.props.rejectionReason;
  }

  // ===========================================================================
  // METADATA
  // ===========================================================================

  public get metadata(): Readonly<Record<string, unknown>> | undefined {
    return this.props.metadata !== undefined
      ? VerificationRequestEntity.cloneMetadata(this.props.metadata)
      : undefined;
  }

  // ===========================================================================
  // LIFECYCLE — APPROVE
  // ===========================================================================

  public approve(
    reviewedByPublicId: IdentityPublicId,
    at: Date = new Date(),
  ): void {
    if (reviewedByPublicId === undefined) {
      throw new VerificationRequestInvalidStatusException(
        'A verification request reviewer is required for approval.',
      );
    }

    const timestamp = this.resolveOperationTimestamp(at);

    if (!this.props.status.canApprove()) {
      throw new VerificationRequestInvalidStatusException(
        `Verification request ${this.publicId.value} cannot be approved from status ${this.props.status.value}.`,
      );
    }

    this.props.status = VerificationRequestStatus.create('APPROVED');

    this.props.reviewedAt = timestamp;

    this.props.reviewedByPublicId = reviewedByPublicId;

    delete this.props.rejectionReason;

    this.touch(timestamp);
  }

  // ===========================================================================
  // LIFECYCLE — REJECT
  // ===========================================================================

  public reject(
    reviewedByPublicId: IdentityPublicId,
    rejectionReason: string,
    at: Date = new Date(),
  ): void {
    if (reviewedByPublicId === undefined) {
      throw new VerificationRequestInvalidStatusException(
        'A verification request reviewer is required for rejection.',
      );
    }

    const timestamp = this.resolveOperationTimestamp(at);

    if (!this.props.status.canReject()) {
      throw new VerificationRequestInvalidStatusException(
        `Verification request ${this.publicId.value} cannot be rejected from status ${this.props.status.value}.`,
      );
    }

    const reason = VerificationRequestEntity.normalizeReason(rejectionReason);

    if (reason.length === 0) {
      throw new VerificationRequestInvalidStatusException(
        'A rejected verification request must have a rejection reason.',
      );
    }

    this.props.status = VerificationRequestStatus.create('REJECTED');

    this.props.reviewedAt = timestamp;

    this.props.reviewedByPublicId = reviewedByPublicId;

    this.props.rejectionReason = reason;

    this.touch(timestamp);
  }

  // ===========================================================================
  // LIFECYCLE — CANCEL
  // ===========================================================================

  public cancel(at: Date = new Date()): void {
    const timestamp = this.resolveOperationTimestamp(at);

    if (!this.props.status.canCancel()) {
      throw new VerificationRequestInvalidStatusException(
        `Verification request ${this.publicId.value} cannot be cancelled from status ${this.props.status.value}.`,
      );
    }

    this.props.status = VerificationRequestStatus.create('CANCELLED');

    delete this.props.reviewedAt;

    delete this.props.reviewedByPublicId;

    delete this.props.rejectionReason;

    this.touch(timestamp);
  }

  // ===========================================================================
  // AUDIT TIMESTAMPS
  // ===========================================================================

  public get createdAt(): Date {
    return VerificationRequestEntity.cloneDate(this.props.createdAt);
  }

  public get updatedAt(): Date {
    return VerificationRequestEntity.cloneDate(this.props.updatedAt);
  }

  public setUpdatedAt(updatedAt: Date): void {
    VerificationRequestEntity.ensureValidDate(
      updatedAt,
      'A verification request must have a valid updatedAt timestamp.',
    );

    if (updatedAt.getTime() < this.props.createdAt.getTime()) {
      throw new VerificationRequestInvalidStatusException(
        'Verification request updatedAt cannot occur before createdAt.',
      );
    }

    if (updatedAt.getTime() < this.props.updatedAt.getTime()) {
      throw new VerificationRequestInvalidStatusException(
        'Verification request updatedAt cannot move backwards.',
      );
    }

    this.props.updatedAt = VerificationRequestEntity.cloneDate(updatedAt);
  }

  // ===========================================================================
  // TOUCH
  // ===========================================================================

  public override touch(at: Date = new Date()): void {
    VerificationRequestEntity.ensureValidDate(
      at,
      'A verification request audit timestamp must be valid.',
    );

    if (at.getTime() < this.props.createdAt.getTime()) {
      throw new VerificationRequestInvalidStatusException(
        'Verification request audit timestamp cannot occur before createdAt.',
      );
    }

    if (at.getTime() < this.props.updatedAt.getTime()) {
      throw new VerificationRequestInvalidStatusException(
        'Verification request audit timestamp cannot move backwards.',
      );
    }

    this.props.updatedAt = VerificationRequestEntity.cloneDate(at);
  }

  // ===========================================================================
  // EQUALITY
  // ===========================================================================

  public override equals(other?: VerificationRequestEntity): boolean {
    if (other === undefined) {
      return false;
    }

    return this.id.equals(other.id);
  }

  // ===========================================================================
  // STATE VALIDATION
  // ===========================================================================

  private static validateState(
    props: VerificationRequestValidationProps,
  ): void {
    const {
      verificationPublicId,
      type,
      assetPublicId,
      status,
      submittedAt,
      reviewedAt,
      reviewedByPublicId,
      rejectionReason,
      metadata,
      createdAt,
      updatedAt,
    } = props;

    // -------------------------------------------------------------------------
    // Required state
    // -------------------------------------------------------------------------

    if (verificationPublicId === undefined) {
      throw new VerificationRequestInvalidStatusException(
        'Verification request parent verification public ID is required.',
      );
    }

    if (type === undefined) {
      throw new VerificationRequestInvalidStatusException(
        'Verification request type is required.',
      );
    }

    if (assetPublicId === undefined) {
      throw new VerificationRequestInvalidStatusException(
        'Verification request asset public ID is required.',
      );
    }

    if (status === undefined) {
      throw new VerificationRequestInvalidStatusException(
        'Verification request status is required.',
      );
    }

    // -------------------------------------------------------------------------
    // Dates
    // -------------------------------------------------------------------------

    VerificationRequestEntity.ensureValidDate(
      submittedAt,
      'A verification request must have a valid submittedAt timestamp.',
    );

    VerificationRequestEntity.ensureValidDate(
      createdAt,
      'A verification request must have a valid createdAt timestamp.',
    );

    VerificationRequestEntity.ensureValidDate(
      updatedAt,
      'A verification request must have a valid updatedAt timestamp.',
    );

    if (reviewedAt !== undefined) {
      VerificationRequestEntity.ensureValidDate(
        reviewedAt,
        'A verification request must have a valid reviewedAt timestamp.',
      );
    }

    // -------------------------------------------------------------------------
    // Timestamp ordering
    //
    // We intentionally do NOT enforce:
    //
    //     createdAt >= submittedAt
    //
    // because the frozen persistence model does not define such an invariant.
    //
    // We enforce:
    //
    //     reviewedAt >= submittedAt
    //     updatedAt  >= createdAt
    // -------------------------------------------------------------------------

    if (updatedAt.getTime() < createdAt.getTime()) {
      throw new VerificationRequestInvalidStatusException(
        'Verification request update cannot occur before creation.',
      );
    }

    if (
      reviewedAt !== undefined &&
      reviewedAt.getTime() < submittedAt.getTime()
    ) {
      throw new VerificationRequestInvalidStatusException(
        'Verification request review cannot occur before submission.',
      );
    }

    if (
      reviewedAt !== undefined &&
      reviewedAt.getTime() > updatedAt.getTime()
    ) {
      throw new VerificationRequestInvalidStatusException(
        'Verification request update cannot occur before its review.',
      );
    }

    // -------------------------------------------------------------------------
    // Metadata
    // -------------------------------------------------------------------------

    VerificationRequestEntity.validateMetadata(metadata);

    // -------------------------------------------------------------------------
    // PENDING
    // -------------------------------------------------------------------------

    if (status.isPending()) {
      if (reviewedAt !== undefined) {
        throw new VerificationRequestInvalidStatusException(
          'A PENDING verification request cannot have a reviewedAt timestamp.',
        );
      }

      if (reviewedByPublicId !== undefined) {
        throw new VerificationRequestInvalidStatusException(
          'A PENDING verification request cannot have a reviewer.',
        );
      }

      if (rejectionReason !== undefined) {
        throw new VerificationRequestInvalidStatusException(
          'A PENDING verification request cannot have a rejection reason.',
        );
      }

      return;
    }

    // -------------------------------------------------------------------------
    // APPROVED
    // -------------------------------------------------------------------------

    if (status.isApproved()) {
      if (reviewedAt === undefined) {
        throw new VerificationRequestInvalidStatusException(
          'An APPROVED verification request must have a reviewedAt timestamp.',
        );
      }

      if (reviewedByPublicId === undefined) {
        throw new VerificationRequestInvalidStatusException(
          'An APPROVED verification request must have a reviewer.',
        );
      }

      if (rejectionReason !== undefined) {
        throw new VerificationRequestInvalidStatusException(
          'An APPROVED verification request cannot have a rejection reason.',
        );
      }

      return;
    }

    // -------------------------------------------------------------------------
    // REJECTED
    // -------------------------------------------------------------------------

    if (status.isRejected()) {
      if (reviewedAt === undefined) {
        throw new VerificationRequestInvalidStatusException(
          'A REJECTED verification request must have a reviewedAt timestamp.',
        );
      }

      if (reviewedByPublicId === undefined) {
        throw new VerificationRequestInvalidStatusException(
          'A REJECTED verification request must have a reviewer.',
        );
      }

      if (
        rejectionReason === undefined ||
        rejectionReason.trim().length === 0
      ) {
        throw new VerificationRequestInvalidStatusException(
          'A REJECTED verification request must have a rejection reason.',
        );
      }

      return;
    }

    // -------------------------------------------------------------------------
    // CANCELLED
    // -------------------------------------------------------------------------

    if (status.isCancelled()) {
      if (reviewedAt !== undefined) {
        throw new VerificationRequestInvalidStatusException(
          'A CANCELLED verification request cannot have a reviewedAt timestamp.',
        );
      }

      if (reviewedByPublicId !== undefined) {
        throw new VerificationRequestInvalidStatusException(
          'A CANCELLED verification request cannot have a reviewer.',
        );
      }

      if (rejectionReason !== undefined) {
        throw new VerificationRequestInvalidStatusException(
          'A CANCELLED verification request cannot have a rejection reason.',
        );
      }

      return;
    }

    // -------------------------------------------------------------------------
    // Unsupported status
    // -------------------------------------------------------------------------

    throw new VerificationRequestInvalidStatusException(
      `Verification request ${status.value} is not a supported lifecycle status.`,
    );
  }

  // ===========================================================================
  // OPERATION TIMESTAMP
  // ===========================================================================

  /**
   * Validates an operation timestamp before any state mutation.
   *
   * An operation cannot happen:
   *
   * - before request submission;
   * - before request creation;
   * - before the most recent recorded update.
   *
   * Validating before mutation prevents partially changed entity state if
   * the timestamp is invalid.
   */
  private resolveOperationTimestamp(at: Date): Date {
    VerificationRequestEntity.ensureValidDate(
      at,
      'A verification request operation must have a valid timestamp.',
    );

    if (at.getTime() < this.props.submittedAt.getTime()) {
      throw new VerificationRequestInvalidStatusException(
        'Verification request operations cannot occur before submission.',
      );
    }

    if (at.getTime() < this.props.createdAt.getTime()) {
      throw new VerificationRequestInvalidStatusException(
        'Verification request operations cannot occur before creation.',
      );
    }

    if (at.getTime() < this.props.updatedAt.getTime()) {
      throw new VerificationRequestInvalidStatusException(
        'Verification request operations cannot move the audit timestamp backwards.',
      );
    }

    return VerificationRequestEntity.cloneDate(at);
  }

  // ===========================================================================
  // DATE VALIDATION
  // ===========================================================================

  private static ensureValidDate(date: Date, message: string): void {
    if (!(date instanceof Date) || !Number.isFinite(date.getTime())) {
      throw new VerificationRequestInvalidStatusException(message);
    }
  }

  // ===========================================================================
  // REJECTION REASON
  // ===========================================================================

  private static normalizeReason(reason: string): string {
    if (typeof reason !== 'string') {
      return '';
    }

    return reason.trim();
  }

  // ===========================================================================
  // METADATA VALIDATION
  // ===========================================================================

  private static validateMetadata(
    metadata: Record<string, unknown> | undefined,
  ): void {
    if (metadata === undefined) {
      return;
    }

    if (
      typeof metadata !== 'object' ||
      metadata === null ||
      Array.isArray(metadata)
    ) {
      throw new VerificationRequestInvalidStatusException(
        'Verification request metadata must be a JSON object.',
      );
    }

    VerificationRequestEntity.validateJsonValue(metadata);
  }

  /**
   * Ensures metadata contains JSON-compatible values only.
   *
   * Prisma JSON fields cannot safely represent arbitrary JavaScript values
   * such as undefined, functions, symbols, BigInt, or non-finite numbers.
   */
  private static validateJsonValue(value: unknown): void {
    if (
      value === null ||
      typeof value === 'string' ||
      typeof value === 'boolean'
    ) {
      return;
    }

    if (typeof value === 'number') {
      if (!Number.isFinite(value)) {
        throw new VerificationRequestInvalidStatusException(
          'Verification request metadata cannot contain non-finite numbers.',
        );
      }

      return;
    }

    if (Array.isArray(value)) {
      for (const item of value) {
        VerificationRequestEntity.validateJsonValue(item);
      }

      return;
    }

    if (typeof value === 'object') {
      const prototype = Reflect.getPrototypeOf(value);

      if (prototype !== Object.prototype && prototype !== null) {
        throw new VerificationRequestInvalidStatusException(
          'Verification request metadata must contain plain JSON objects.',
        );
      }

      for (const item of Object.values(value)) {
        VerificationRequestEntity.validateJsonValue(item);
      }

      return;
    }

    throw new VerificationRequestInvalidStatusException(
      'Verification request metadata contains a non-JSON-compatible value.',
    );
  }

  // ===========================================================================
  // DATE CLONING
  // ===========================================================================

  private static cloneDate(date: Date): Date {
    return new Date(date.getTime());
  }

  // ===========================================================================
  // METADATA CLONING
  // ===========================================================================

  /**
   * Deep-clones JSON-compatible metadata.
   *
   * This prevents external callers from mutating nested metadata objects
   * after they have entered the domain entity.
   */
  private static cloneMetadata(
    metadata: Record<string, unknown>,
  ): Record<string, unknown> {
    VerificationRequestEntity.validateMetadata(metadata);

    return VerificationRequestEntity.cloneJsonObject(metadata);
  }

  private static cloneJsonObject(
    value: Record<string, unknown>,
  ): Record<string, unknown> {
    const clone: Record<string, unknown> = {};

    for (const [key, item] of Object.entries(value)) {
      clone[key] = VerificationRequestEntity.cloneJsonValue(item);
    }

    return clone;
  }

  private static cloneJsonValue(value: unknown): unknown {
    if (
      value === null ||
      typeof value === 'string' ||
      typeof value === 'boolean' ||
      typeof value === 'number'
    ) {
      return value;
    }

    if (Array.isArray(value)) {
      return value.map((item) =>
        VerificationRequestEntity.cloneJsonValue(item),
      );
    }

    if (typeof value === 'object') {
      return VerificationRequestEntity.cloneJsonObject(
        value as Record<string, unknown>,
      );
    }

    throw new VerificationRequestInvalidStatusException(
      'Verification request metadata contains a non-JSON-compatible value.',
    );
  }
}
