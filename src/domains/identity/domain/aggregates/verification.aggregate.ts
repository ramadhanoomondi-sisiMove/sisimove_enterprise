// -----------------------------------------------------------------------------
// Verification Aggregate
// -----------------------------------------------------------------------------
//
// Aggregate boundary:
//
// VerificationAggregate
// └── VerificationEntity
//     └── VerificationRequestEntity[]
//
// VerificationEntity is the aggregate root entity.
//
// VerificationAggregate is the authoritative mutation boundary for the
// complete Verification lifecycle and the lifecycle of its owned
// VerificationRequestEntity instances.
//
// MEMBER verification requires BOTH:
// - approved PROFILE_PHOTO evidence;
// - approved GOVERNMENT_ID evidence.
//
// Evidence replacement is supported after MEMBER verification.
//
// Existing accepted evidence remains valid while a replacement request is
// pending or rejected. A replacement becomes the latest accepted evidence
// only after its request is approved.
//
// -----------------------------------------------------------------------------

// -----------------------------------------------------------------------------
// Foundation
// -----------------------------------------------------------------------------

import { AggregateRoot } from '../../../../foundation/kernel/domain/aggregate-root';

// -----------------------------------------------------------------------------
// Domain Entities
// -----------------------------------------------------------------------------

import { VerificationEntity } from '../entities/verification.entity';

import { VerificationRequestEntity } from '../entities/verification-request.entity';

// -----------------------------------------------------------------------------
// Domain Events
// -----------------------------------------------------------------------------

import {
  VerificationApprovedEvent,
  VerificationCreatedEvent,
  VerificationExpiredEvent,
  VerificationRejectedEvent,
  VerificationRequestApprovedEvent,
  VerificationRequestCancelledEvent,
  VerificationRequestCreatedEvent,
  VerificationRequestRejectedEvent,
  VerificationRequestSubmittedEvent,
} from '../events';

// -----------------------------------------------------------------------------
// Domain Exceptions
// -----------------------------------------------------------------------------

import { VerificationInvariantException } from '../exceptions/verification-invariant.exception';

import { VerificationRequestNotFoundException } from '../exceptions/verification-request-not-found.exception';

// -----------------------------------------------------------------------------
// Value Objects
// -----------------------------------------------------------------------------

import { VerificationPublicId } from '../value-objects/verification-public-id.vo';

import type { IdentityPublicId } from '../value-objects/identity-public-id.vo';

import type { VerificationLevel } from '../value-objects/verification-level.vo';

import type { VerificationRequestAssetPublicId } from '../value-objects/verification-request-asset-public-id.vo';

import type { VerificationRequestType } from '../value-objects/verification-request-type.vo';

import type { VerificationStatus } from '../value-objects/verification-status.vo';

// =============================================================================
// Creation Properties
// =============================================================================

export interface CreateVerificationAggregateProps {
  identityPublicId: IdentityPublicId;
}

// =============================================================================
// Verification Request Creation Properties
// =============================================================================

export interface CreateVerificationRequestProps {
  type: VerificationRequestType;
  assetPublicId: VerificationRequestAssetPublicId;
}

// =============================================================================
// Aggregate Properties
// =============================================================================

interface VerificationAggregateProps {
  verification: VerificationEntity;
}

// =============================================================================
// Verification Aggregate
// =============================================================================

export class VerificationAggregate extends AggregateRoot<VerificationAggregateProps> {
  // ===========================================================================
  // Constructor
  // ===========================================================================

  private constructor(props: VerificationAggregateProps) {
    super(props, props.verification.id, props.verification.publicId);
  }

  // ===========================================================================
  // Factory — Create
  // ===========================================================================

  public static create(
    props: CreateVerificationAggregateProps,
    correlationId: string,
    createdAt: Date = new Date(),
  ): VerificationAggregate {
    VerificationAggregate.ensureCorrelationIdValue(correlationId);

    if (props === undefined) {
      throw new VerificationInvariantException(
        'Verification creation properties are required.',
      );
    }

    if (props.identityPublicId === undefined) {
      throw new VerificationInvariantException(
        'Verification identity public ID is required.',
      );
    }

    VerificationAggregate.ensureValidDate(
      createdAt,
      'Verification creation timestamp must be valid.',
    );

    const verificationPublicId = new VerificationPublicId();

    const verification = VerificationEntity.create({
      publicId: verificationPublicId,
      identityPublicId: props.identityPublicId,
      createdAt,
      updatedAt: createdAt,
      requests: [],
    });

    const aggregate = new VerificationAggregate({
      verification,
    });

    aggregate.ensureAggregateConsistency();

    aggregate.addDomainEvent(
      new VerificationCreatedEvent(
        aggregate.id.value,
        aggregate.publicId,
        aggregate.identityPublicId,
        aggregate.status,
        aggregate.level,
        correlationId,
      ),
    );

    return aggregate;
  }

  // ===========================================================================
  // Factory — Rehydrate
  // ===========================================================================

  public static rehydrate(
    verification: VerificationEntity,
  ): VerificationAggregate {
    if (verification === undefined) {
      throw new VerificationInvariantException(
        'Verification aggregate root is required.',
      );
    }

    const aggregate = new VerificationAggregate({
      verification,
    });

    aggregate.ensureAggregateConsistency();

    return aggregate;
  }

  // ===========================================================================
  // Aggregate State
  // ===========================================================================

  public get verification(): VerificationEntity {
    return this.props.verification;
  }

  public get requests(): readonly VerificationRequestEntity[] {
    return this.verification.requests;
  }

  // ===========================================================================
  // Aggregate Identity
  // ===========================================================================

  public override get id(): typeof this.verification.id {
    return this.verification.id;
  }

  public override get publicId(): typeof this.verification.publicId {
    return this.verification.publicId;
  }

  // ===========================================================================
  // Verification Identity
  // ===========================================================================

  public get identityPublicId(): IdentityPublicId {
    return this.verification.identityPublicId;
  }

  // ===========================================================================
  // Verification State
  // ===========================================================================

  public get status(): VerificationStatus {
    return this.verification.status;
  }

  public get level(): VerificationLevel {
    return this.verification.level;
  }

  // ===========================================================================
  // Verification Evidence
  // ===========================================================================

  public get profilePhotoVerified(): boolean {
    return this.verification.profilePhotoVerified;
  }

  public get governmentIdVerified(): boolean {
    return this.verification.governmentIdVerified;
  }

  public get driverLicenseVerified(): boolean {
    return this.verification.driverLicenseVerified;
  }

  // ===========================================================================
  // Verification Timestamps
  // ===========================================================================

  public get verifiedAt(): Date | undefined {
    return this.verification.verifiedAt;
  }

  public get expiresAt(): Date | undefined {
    return this.verification.expiresAt;
  }

  public get memberVerifiedAt(): Date | undefined {
    return this.verification.memberVerifiedAt;
  }

  public get driverVerifiedAt(): Date | undefined {
    return this.verification.driverVerifiedAt;
  }

  public get profilePhotoVerifiedAt(): Date | undefined {
    return this.verification.profilePhotoVerifiedAt;
  }

  public get governmentIdVerifiedAt(): Date | undefined {
    return this.verification.governmentIdVerifiedAt;
  }

  public get driverLicenseVerifiedAt(): Date | undefined {
    return this.verification.driverLicenseVerifiedAt;
  }

  // ===========================================================================
  // Verification Review
  // ===========================================================================

  public get reviewedByPublicId(): IdentityPublicId | undefined {
    return this.verification.reviewedByPublicId;
  }

  public get rejectionReason(): string | undefined {
    return this.verification.rejectionReason;
  }

  public get lastReviewedAt(): Date | undefined {
    return this.verification.lastReviewedAt;
  }

  // ===========================================================================
  // Audit
  // ===========================================================================

  public get createdAt(): Date {
    return this.verification.createdAt;
  }

  public get updatedAt(): Date {
    return this.verification.updatedAt;
  }

  // ===========================================================================
  // Verification Lifecycle Queries
  // ===========================================================================

  public isPending(): boolean {
    return this.verification.isPending();
  }

  public isVerified(): boolean {
    return this.verification.isVerified();
  }

  public isRejected(): boolean {
    return this.verification.isRejected();
  }

  public isExpired(): boolean {
    return this.verification.isExpired();
  }

  public isRevoked(): boolean {
    return this.verification.isRevoked();
  }

  public isTerminal(): boolean {
    return this.verification.isTerminal();
  }

  public isActive(at: Date = new Date()): boolean {
    VerificationAggregate.ensureValidDate(
      at,
      'Verification active-state timestamp must be valid.',
    );

    return this.verification.isActive(at);
  }

  // ===========================================================================
  // Verification Level Queries
  // ===========================================================================

  public isNoneLevel(): boolean {
    return this.verification.isNoneLevel();
  }

  public isMemberLevel(): boolean {
    return this.verification.isMemberLevel();
  }

  public isDriverLevel(): boolean {
    return this.verification.isDriverLevel();
  }

  public isMemberVerified(): boolean {
    return this.isVerified() && this.isMemberLevel();
  }

  public isDriverVerified(): boolean {
    return this.isVerified() && this.isDriverLevel();
  }

  // ===========================================================================
  // Evidence Queries
  // ===========================================================================

  public hasProfilePhotoVerification(): boolean {
    return this.verification.hasProfilePhotoVerification();
  }

  public hasGovernmentIdVerification(): boolean {
    return this.verification.hasGovernmentIdVerification();
  }

  public hasDriverLicenseVerification(): boolean {
    return this.verification.hasDriverLicenseVerification();
  }

  /**
   * Both accepted evidence types are mandatory for MEMBER verification.
   */
  public hasRequiredMemberVerification(): boolean {
    return (
      this.hasProfilePhotoVerification() && this.hasGovernmentIdVerification()
    );
  }

  public hasRequiredDriverVerification(): boolean {
    return this.hasDriverLicenseVerification();
  }

  // ===========================================================================
  // Verification Grant Queries
  // ===========================================================================

  public canGrantMemberVerification(): boolean {
    return this.isPending() && this.hasRequiredMemberVerification();
  }

  public canGrantDriverVerification(at: Date = new Date()): boolean {
    VerificationAggregate.ensureValidDate(
      at,
      'Verification driver-upgrade timestamp must be valid.',
    );

    return (
      this.isMemberVerified() &&
      this.isActive(at) &&
      this.hasRequiredDriverVerification()
    );
  }

  public canRequestDriverVerification(at: Date = new Date()): boolean {
    VerificationAggregate.ensureValidDate(
      at,
      'Verification driver-request timestamp must be valid.',
    );

    return this.isMemberVerified() && this.isActive(at);
  }

  // ===========================================================================
  // Verification Requests — Queries
  // ===========================================================================

  public findRequest(
    requestPublicId: VerificationRequestEntity['publicId'],
  ): VerificationRequestEntity | undefined {
    if (requestPublicId === undefined) {
      return undefined;
    }

    return this.requests.find((request) =>
      request.publicId.equals(requestPublicId),
    );
  }

  public getRequest(
    requestPublicId: VerificationRequestEntity['publicId'],
  ): VerificationRequestEntity {
    if (requestPublicId === undefined) {
      throw new VerificationRequestNotFoundException(
        `Verification request was not supplied for verification ${this.publicId.value}.`,
      );
    }

    const request = this.findRequest(requestPublicId);

    if (request === undefined) {
      throw new VerificationRequestNotFoundException(
        `Verification request ${requestPublicId.value} was not found in verification ${this.publicId.value}.`,
      );
    }

    return request;
  }

  public findRequestsByType(
    type: VerificationRequestType,
  ): readonly VerificationRequestEntity[] {
    if (type === undefined) {
      throw new VerificationInvariantException(
        'Verification request type is required.',
      );
    }

    return this.requests.filter((request) => request.type.equals(type));
  }

  public findPendingRequestByType(
    type: VerificationRequestType,
  ): VerificationRequestEntity | undefined {
    if (type === undefined) {
      throw new VerificationInvariantException(
        'Verification request type is required.',
      );
    }

    return this.requests.find(
      (request) => request.type.equals(type) && request.isPending(),
    );
  }

  public hasPendingRequest(type: VerificationRequestType): boolean {
    if (type === undefined) {
      throw new VerificationInvariantException(
        'Verification request type is required.',
      );
    }

    return this.findPendingRequestByType(type) !== undefined;
  }

  public get pendingRequests(): readonly VerificationRequestEntity[] {
    return this.requests.filter((request) => request.isPending());
  }

  public hasPendingRequests(): boolean {
    return this.pendingRequests.length > 0;
  }

  // ===========================================================================
  // Verification Requests — Create / Submit
  // ===========================================================================

  public readonly createRequest = (
    props: CreateVerificationRequestProps,
    correlationId: string,
    submittedAt: Date = new Date(),
  ): VerificationRequestEntity => {
    this.ensureCorrelationId(correlationId);

    if (props === undefined) {
      throw new VerificationInvariantException(
        'Verification request creation properties are required.',
      );
    }

    if (props.type === undefined) {
      throw new VerificationInvariantException(
        'Verification request type is required.',
      );
    }

    if (props.assetPublicId === undefined) {
      throw new VerificationInvariantException(
        'Verification request asset public ID is required.',
      );
    }

    VerificationAggregate.ensureValidDate(
      submittedAt,
      'Verification request submission timestamp must be valid.',
    );

    this.ensureRequestCreationAllowed(props.type, submittedAt);

    if (this.hasPendingRequest(props.type)) {
      throw new VerificationInvariantException(
        `A pending ${props.type.value} verification request already exists for verification ${this.publicId.value}.`,
      );
    }

    const request = VerificationRequestEntity.create({
      verificationPublicId: this.publicId,
      type: props.type,
      assetPublicId: props.assetPublicId,
      submittedAt,
      createdAt: submittedAt,
      updatedAt: submittedAt,
    });

    this.verification.addRequest(request, submittedAt);

    const requestSubmittedAt = request.submittedAt();

    this.addDomainEvent(
      new VerificationRequestCreatedEvent(
        this.id.value,
        request.publicId,
        this.publicId,
        this.identityPublicId,
        request.assetPublicId,
        request.type,
        request.status,
        requestSubmittedAt,
        correlationId,
      ),
    );

    this.addDomainEvent(
      new VerificationRequestSubmittedEvent(
        this.id.value,
        request.publicId,
        this.publicId,
        this.identityPublicId,
        request.assetPublicId,
        request.type,
        request.status,
        requestSubmittedAt,
        correlationId,
      ),
    );

    this.touchAggregate(submittedAt);

    this.ensureAggregateConsistency();

    return request;
  };

  // ===========================================================================
  // Verification Requests — Rehydration
  // ===========================================================================

  public addRequestEntity(request: VerificationRequestEntity): void {
    if (request === undefined) {
      throw new VerificationInvariantException(
        'Verification request entity is required.',
      );
    }

    if (!request.verificationPublicId.equals(this.publicId)) {
      throw new VerificationInvariantException(
        `Verification request ${request.publicId.value} does not belong to verification ${this.publicId.value}.`,
      );
    }

    if (this.findRequest(request.publicId) !== undefined) {
      throw new VerificationInvariantException(
        `Verification ${this.publicId.value} already contains request ${request.publicId.value}.`,
      );
    }

    this.verification.addRequest(request, this.updatedAt);

    this.ensureAggregateConsistency();
  }

  // ===========================================================================
  // Verification Requests — Approval
  // ===========================================================================

  public approveRequest(
    requestPublicId: VerificationRequestEntity['publicId'],
    reviewedByPublicId: IdentityPublicId,
    correlationId: string,
    reviewedAt: Date = new Date(),
  ): void {
    this.ensureCorrelationId(correlationId);

    if (reviewedByPublicId === undefined) {
      throw new VerificationInvariantException(
        'Verification request reviewer public ID is required.',
      );
    }

    VerificationAggregate.ensureValidDate(
      reviewedAt,
      'Verification request review timestamp must be valid.',
    );

    const request = this.getRequest(requestPublicId);

    // Validate the evidence transition before mutating the request.
    this.ensureApprovedEvidenceCanBeApplied(request);

    request.approve(reviewedByPublicId, reviewedAt);

    this.applyApprovedEvidence(request, reviewedAt);

    this.addDomainEvent(
      new VerificationRequestApprovedEvent(
        this.id.value,
        request.publicId,
        this.publicId,
        this.identityPublicId,
        request.type,
        request.status,
        reviewedByPublicId,
        reviewedAt,
        correlationId,
      ),
    );

    this.touchAggregate(reviewedAt);

    this.ensureAggregateConsistency();
  }

  // ===========================================================================
  // Verification Requests — Rejection
  // ===========================================================================

  public rejectRequest(
    requestPublicId: VerificationRequestEntity['publicId'],
    reviewedByPublicId: IdentityPublicId,
    reason: string,
    correlationId: string,
    reviewedAt: Date = new Date(),
  ): void {
    this.ensureCorrelationId(correlationId);

    if (reviewedByPublicId === undefined) {
      throw new VerificationInvariantException(
        'Verification request reviewer public ID is required.',
      );
    }

    if (typeof reason !== 'string' || reason.trim().length === 0) {
      throw new VerificationInvariantException(
        'Verification request rejection reason is required.',
      );
    }

    VerificationAggregate.ensureValidDate(
      reviewedAt,
      'Verification request review timestamp must be valid.',
    );

    const request = this.getRequest(requestPublicId);

    const normalizedReason = reason.trim();

    request.reject(reviewedByPublicId, normalizedReason, reviewedAt);

    this.addDomainEvent(
      new VerificationRequestRejectedEvent(
        this.id.value,
        request.publicId,
        this.publicId,
        this.identityPublicId,
        request.type,
        request.status,
        reviewedByPublicId,
        reviewedAt,
        normalizedReason,
        correlationId,
      ),
    );

    this.touchAggregate(reviewedAt);

    this.ensureAggregateConsistency();
  }

  // ===========================================================================
  // Verification Requests — Cancellation
  // ===========================================================================

  public cancelRequest(
    requestPublicId: VerificationRequestEntity['publicId'],
    correlationId: string,
    cancelledAt: Date = new Date(),
  ): void {
    this.ensureCorrelationId(correlationId);

    VerificationAggregate.ensureValidDate(
      cancelledAt,
      'Verification request cancellation timestamp must be valid.',
    );

    const request = this.getRequest(requestPublicId);

    request.cancel(cancelledAt);

    this.addDomainEvent(
      new VerificationRequestCancelledEvent(
        this.id.value,
        request.publicId,
        this.publicId,
        this.identityPublicId,
        request.type,
        request.status,
        cancelledAt,
        correlationId,
      ),
    );

    this.touchAggregate(cancelledAt);

    this.ensureAggregateConsistency();
  }

  // ===========================================================================
  // Verification — Grant MEMBER
  // ===========================================================================

  public grantMemberVerification(
    requestPublicId: VerificationRequestEntity['publicId'],
    reviewedByPublicId: IdentityPublicId,
    correlationId: string,
    verifiedAt: Date = new Date(),
    expiresAt?: Date,
  ): void {
    this.ensureCorrelationId(correlationId);

    if (reviewedByPublicId === undefined) {
      throw new VerificationInvariantException(
        'Verification reviewer public ID is required.',
      );
    }

    VerificationAggregate.ensureValidDate(
      verifiedAt,
      'Verification timestamp must be valid.',
    );

    VerificationAggregate.ensureExpirationAfter(
      verifiedAt,
      expiresAt,
      'Verification expiration must occur after verification timestamp.',
    );

    if (!this.canGrantMemberVerification()) {
      throw new VerificationInvariantException(
        `Verification ${this.publicId.value} does not currently satisfy MEMBER verification requirements. Both profile photo and government ID evidence must be accepted.`,
      );
    }

    const request = this.getRequest(requestPublicId);

    this.ensureApprovedMemberVerificationRequest(request);

    const previousStatus = this.status;
    const previousLevel = this.level;

    this.verification.verifyMember(reviewedByPublicId, verifiedAt, expiresAt);

    this.recordVerificationApprovalIfChanged(
      previousStatus,
      previousLevel,
      request,
      verifiedAt,
      reviewedByPublicId,
      correlationId,
    );

    this.touchAggregate(verifiedAt);

    this.ensureAggregateConsistency();
  }

  // ===========================================================================
  // Verification — Grant DRIVER
  // ===========================================================================

  public grantDriverVerification(
    requestPublicId: VerificationRequestEntity['publicId'],
    reviewedByPublicId: IdentityPublicId,
    correlationId: string,
    verifiedAt: Date = new Date(),
    expiresAt?: Date,
  ): void {
    this.ensureCorrelationId(correlationId);

    if (reviewedByPublicId === undefined) {
      throw new VerificationInvariantException(
        'Verification reviewer public ID is required.',
      );
    }

    VerificationAggregate.ensureValidDate(
      verifiedAt,
      'Verification timestamp must be valid.',
    );

    VerificationAggregate.ensureExpirationAfter(
      verifiedAt,
      expiresAt,
      'Verification expiration must occur after verification timestamp.',
    );

    if (!this.canGrantDriverVerification(verifiedAt)) {
      throw new VerificationInvariantException(
        `Verification ${this.publicId.value} does not currently satisfy DRIVER upgrade requirements.`,
      );
    }

    const request = this.getRequest(requestPublicId);

    this.ensureApprovedDriverVerificationRequest(request);

    const previousStatus = this.status;
    const previousLevel = this.level;

    this.verification.verifyDriver(reviewedByPublicId, verifiedAt, expiresAt);

    this.recordVerificationApprovalIfChanged(
      previousStatus,
      previousLevel,
      request,
      verifiedAt,
      reviewedByPublicId,
      correlationId,
    );

    this.touchAggregate(verifiedAt);

    this.ensureAggregateConsistency();
  }

  // ===========================================================================
  // Verification — Rejection
  // ===========================================================================

  public reject(
    requestPublicId: VerificationRequestEntity['publicId'],
    reviewedByPublicId: IdentityPublicId,
    reason: string,
    correlationId: string,
    reviewedAt: Date = new Date(),
  ): void {
    this.ensureCorrelationId(correlationId);

    if (reviewedByPublicId === undefined) {
      throw new VerificationInvariantException(
        'Verification reviewer public ID is required.',
      );
    }

    if (typeof reason !== 'string' || reason.trim().length === 0) {
      throw new VerificationInvariantException(
        'Verification rejection reason is required.',
      );
    }

    VerificationAggregate.ensureValidDate(
      reviewedAt,
      'Verification rejection timestamp must be valid.',
    );

    if (!this.isPending()) {
      throw new VerificationInvariantException(
        `Only a PENDING verification can be rejected. Current status is ${this.status.value}.`,
      );
    }

    const request = this.getRequest(requestPublicId);

    this.ensureApprovedMemberVerificationRequest(request);

    const normalizedReason = reason.trim();

    this.verification.reject(reviewedByPublicId, normalizedReason, reviewedAt);

    this.addDomainEvent(
      new VerificationRejectedEvent(
        this.id.value,
        this.publicId,
        this.identityPublicId,
        request.publicId,
        request.type,
        this.status,
        this.level,
        reviewedAt,
        normalizedReason,
        reviewedByPublicId,
        correlationId,
      ),
    );

    this.touchAggregate(reviewedAt);

    this.ensureAggregateConsistency();
  }

  // ===========================================================================
  // Verification — Expiration
  // ===========================================================================

  public expire(correlationId: string, expiredAt: Date = new Date()): void {
    this.ensureCorrelationId(correlationId);

    VerificationAggregate.ensureValidDate(
      expiredAt,
      'Verification expiration timestamp must be valid.',
    );

    if (!this.isVerified()) {
      throw new VerificationInvariantException(
        `Only a VERIFIED verification can expire. Current status is ${this.status.value}.`,
      );
    }

    const verificationExpiresAt = this.expiresAt;

    if (verificationExpiresAt === undefined) {
      throw new VerificationInvariantException(
        `Verified verification ${this.publicId.value} does not have an expiration timestamp.`,
      );
    }

    if (expiredAt.getTime() < verificationExpiresAt.getTime()) {
      throw new VerificationInvariantException(
        `Verification ${this.publicId.value} has not reached its expiration timestamp.`,
      );
    }

    this.verification.expire(expiredAt);

    this.addDomainEvent(
      new VerificationExpiredEvent(
        this.id.value,
        this.publicId,
        this.identityPublicId,
        this.status,
        this.level,
        expiredAt,
        verificationExpiresAt,
        correlationId,
      ),
    );

    this.touchAggregate(expiredAt);

    this.ensureAggregateConsistency();
  }

  // ===========================================================================
  // Verification — Reopen
  // ===========================================================================

  public reopen(correlationId: string, reopenedAt: Date = new Date()): void {
    this.ensureCorrelationId(correlationId);

    VerificationAggregate.ensureValidDate(
      reopenedAt,
      'Verification reopening timestamp must be valid.',
    );

    if (!this.isRejected() && !this.isExpired()) {
      throw new VerificationInvariantException(
        `Only a REJECTED or EXPIRED verification can be reopened. Current status is ${this.status.value}.`,
      );
    }

    this.verification.reopen(reopenedAt);

    this.touchAggregate(reopenedAt);

    this.ensureAggregateConsistency();
  }

  // ===========================================================================
  // Verification — Revocation
  // ===========================================================================

  public revoke(
    revokedByPublicId: IdentityPublicId,
    reason: string,
    correlationId: string,
    revokedAt: Date = new Date(),
  ): void {
    this.ensureCorrelationId(correlationId);

    if (revokedByPublicId === undefined) {
      throw new VerificationInvariantException(
        'Verification revoking identity public ID is required.',
      );
    }

    if (typeof reason !== 'string' || reason.trim().length === 0) {
      throw new VerificationInvariantException(
        'Verification revocation reason is required.',
      );
    }

    VerificationAggregate.ensureValidDate(
      revokedAt,
      'Verification revocation timestamp must be valid.',
    );

    const normalizedReason = reason.trim();

    this.verification.revoke(revokedByPublicId, normalizedReason, revokedAt);

    this.touchAggregate(revokedAt);

    this.ensureAggregateConsistency();
  }

  // ===========================================================================
  // Aggregate Consistency
  // ===========================================================================

  private ensureAggregateConsistency(): void {
    const verification = this.verification;

    if (verification === undefined) {
      throw new VerificationInvariantException(
        'Verification aggregate root is required.',
      );
    }

    if (verification.publicId === undefined) {
      throw new VerificationInvariantException(
        'Verification aggregate public identity is required.',
      );
    }

    if (verification.identityPublicId === undefined) {
      throw new VerificationInvariantException(
        'Verification identity public ID is required.',
      );
    }

    if (verification.requests === undefined) {
      throw new VerificationInvariantException(
        'Verification request collection is required.',
      );
    }

    const verificationPublicId = verification.publicId;

    const requestIds = new Set<string>();
    const pendingRequestTypes = new Set<string>();

    for (const request of verification.requests) {
      if (request === undefined) {
        throw new VerificationInvariantException(
          `Verification ${verificationPublicId.value} contains an invalid request entity.`,
        );
      }

      const requestPublicId = request.publicId.value;

      if (requestIds.has(requestPublicId)) {
        throw new VerificationInvariantException(
          `Verification ${verificationPublicId.value} contains duplicate request ${requestPublicId}.`,
        );
      }

      requestIds.add(requestPublicId);

      if (!request.verificationPublicId.equals(verificationPublicId)) {
        throw new VerificationInvariantException(
          `Verification request ${requestPublicId} does not belong to verification ${verificationPublicId.value}.`,
        );
      }

      if (!request.isPending()) {
        continue;
      }

      const requestType = request.type.value;

      if (pendingRequestTypes.has(requestType)) {
        throw new VerificationInvariantException(
          `Verification ${verificationPublicId.value} contains duplicate pending ${requestType} requests.`,
        );
      }

      pendingRequestTypes.add(requestType);
    }
  }

  // ===========================================================================
  // Request Creation Guards
  // ===========================================================================

  private ensureRequestCreationAllowed(
    type: VerificationRequestType,
    submittedAt: Date,
  ): void {
    const requestType = type.value;

    if (this.isPending()) {
      switch (requestType) {
        case 'PROFILE_PHOTO':
        case 'GOVERNMENT_ID':
        case 'DRIVER_LICENSE':
          return;

        default:
          return this.assertNeverVerificationRequestType(requestType);
      }
    }

    if (this.isMemberVerified()) {
      if (!this.isActive(submittedAt)) {
        throw new VerificationInvariantException(
          `Verification ${this.publicId.value} is no longer active and cannot accept verification requests.`,
        );
      }

      switch (requestType) {
        case 'PROFILE_PHOTO':
        case 'GOVERNMENT_ID':
        case 'DRIVER_LICENSE':
          return;

        default:
          return this.assertNeverVerificationRequestType(requestType);
      }
    }

    throw new VerificationInvariantException(
      `Verification ${this.publicId.value} cannot create a ${requestType} request from status ${this.status.value} and level ${this.level.value}.`,
    );
  }

  // ===========================================================================
  // Approved Evidence — Preflight
  // ===========================================================================

  /**
   * Validates whether an approved request can contribute evidence before
   * changing the request's lifecycle state.
   *
   * This prevents an unsupported evidence transition from being discovered
   * only after request.approve() has already mutated the request.
   */
  private ensureApprovedEvidenceCanBeApplied(
    request: VerificationRequestEntity,
  ): void {
    if (!request.isPending()) {
      throw new VerificationInvariantException(
        `Only a PENDING verification request can be approved. Request ${request.publicId.value} has status ${request.status.value}.`,
      );
    }

    const type = request.type.value;

    switch (type) {
      case 'PROFILE_PHOTO':
        if (this.isPending()) {
          if (this.hasProfilePhotoVerification()) {
            throw new VerificationInvariantException(
              'Initial PROFILE_PHOTO evidence is already accepted.',
            );
          }

          return;
        }

        if (
          this.isMemberVerified() &&
          this.hasProfilePhotoVerification() &&
          this.isActive()
        ) {
          return;
        }

        throw new VerificationInvariantException(
          `PROFILE_PHOTO evidence cannot be approved in the current verification state ${this.status.value}/${this.level.value}.`,
        );

      case 'GOVERNMENT_ID':
        if (this.isPending()) {
          if (this.hasGovernmentIdVerification()) {
            throw new VerificationInvariantException(
              'Initial GOVERNMENT_ID evidence is already accepted.',
            );
          }

          return;
        }

        if (
          this.isMemberVerified() &&
          this.hasGovernmentIdVerification() &&
          this.isActive()
        ) {
          return;
        }

        throw new VerificationInvariantException(
          `GOVERNMENT_ID evidence cannot be approved in the current verification state ${this.status.value}/${this.level.value}.`,
        );

      case 'DRIVER_LICENSE':
        if (this.isPending()) {
          if (this.hasDriverLicenseVerification()) {
            throw new VerificationInvariantException(
              'Initial DRIVER_LICENSE evidence is already accepted.',
            );
          }

          return;
        }

        if (
          this.isMemberVerified() &&
          this.isActive() &&
          !this.hasDriverLicenseVerification()
        ) {
          return;
        }

        throw new VerificationInvariantException(
          `DRIVER_LICENSE evidence cannot be approved in the current verification state ${this.status.value}/${this.level.value}.`,
        );

      default:
        return this.assertNeverVerificationRequestType(type);
    }
  }

  // ===========================================================================
  // Approved Evidence — Apply
  // ===========================================================================

  /**
   * Applies evidence accepted by an approved VerificationRequest.
   *
   * This operation changes evidence state only.
   *
   * It does not grant aggregate Verification or change Verification level.
   *
   * Initial evidence:
   * - records the first accepted evidence timestamp.
   *
   * Replacement evidence:
   * - updates the accepted evidence timestamp;
   * - preserves the existing MEMBER verification;
   * - preserves memberVerifiedAt;
   * - does not change Verification status or level.
   *
   * The approved VerificationRequest retains the Asset reference associated
   * with the accepted evidence submission.
   */
  private applyApprovedEvidence(
    request: VerificationRequestEntity,
    approvedAt: Date,
  ): void {
    if (!request.isApproved()) {
      throw new VerificationInvariantException(
        `Only an APPROVED verification request can contribute verification evidence. Request ${request.publicId.value} has status ${request.status.value}.`,
      );
    }

    const type = request.type.value;

    switch (type) {
      case 'PROFILE_PHOTO':
        if (this.isMemberVerified()) {
          this.verification.acceptProfilePhotoReplacement(approvedAt);
        } else {
          this.verification.verifyProfilePhoto(approvedAt);
        }

        return;

      case 'GOVERNMENT_ID':
        if (this.isMemberVerified()) {
          this.verification.acceptGovernmentIdReplacement(approvedAt);
        } else {
          this.verification.verifyGovernmentId(approvedAt);
        }

        return;

      case 'DRIVER_LICENSE':
        this.verification.verifyDriverLicense(approvedAt);
        return;

      default:
        return this.assertNeverVerificationRequestType(type);
    }
  }

  // ===========================================================================
  // Verification Grant Guards
  // ===========================================================================

  private ensureApprovedMemberVerificationRequest(
    request: VerificationRequestEntity,
  ): void {
    if (!request.isApproved()) {
      throw new VerificationInvariantException(
        `Verification request ${request.publicId.value} must be APPROVED before MEMBER verification can be granted.`,
      );
    }

    const type = request.type.value;

    switch (type) {
      case 'PROFILE_PHOTO':
        if (!this.hasProfilePhotoVerification()) {
          throw new VerificationInvariantException(
            `Approved PROFILE_PHOTO verification request ${request.publicId.value} has not produced accepted profile-photo evidence.`,
          );
        }

        return;

      case 'GOVERNMENT_ID':
        if (!this.hasGovernmentIdVerification()) {
          throw new VerificationInvariantException(
            `Approved GOVERNMENT_ID verification request ${request.publicId.value} has not produced accepted government-ID evidence.`,
          );
        }

        return;

      case 'DRIVER_LICENSE':
        throw new VerificationInvariantException(
          `Verification request ${request.publicId.value} of type DRIVER_LICENSE cannot be used to grant MEMBER verification.`,
        );

      default:
        return this.assertNeverVerificationRequestType(type);
    }
  }

  private ensureApprovedDriverVerificationRequest(
    request: VerificationRequestEntity,
  ): void {
    if (!request.isApproved()) {
      throw new VerificationInvariantException(
        `Verification request ${request.publicId.value} must be APPROVED before DRIVER verification can be granted.`,
      );
    }

    const type = request.type.value;

    switch (type) {
      case 'DRIVER_LICENSE':
        if (!this.hasDriverLicenseVerification()) {
          throw new VerificationInvariantException(
            `Approved DRIVER_LICENSE verification request ${request.publicId.value} has not produced accepted driver-license evidence.`,
          );
        }

        return;

      case 'PROFILE_PHOTO':
      case 'GOVERNMENT_ID':
        throw new VerificationInvariantException(
          `Verification request ${request.publicId.value} of type ${type} cannot be used to grant DRIVER verification.`,
        );

      default:
        return this.assertNeverVerificationRequestType(type);
    }
  }

  // ===========================================================================
  // Exhaustiveness Guard
  // ===========================================================================

  private assertNeverVerificationRequestType(type: never): never {
    throw new VerificationInvariantException(
      `Unsupported verification request type: ${String(type)}.`,
    );
  }

  // ===========================================================================
  // Verification Event Recording
  // ===========================================================================

  private recordVerificationApprovalIfChanged(
    previousStatus: VerificationStatus,
    previousLevel: VerificationLevel,
    approvedRequest: VerificationRequestEntity,
    verifiedAt: Date,
    reviewedByPublicId: IdentityPublicId,
    correlationId: string,
  ): void {
    const statusChanged = !previousStatus.equals(this.status);
    const levelChanged = !previousLevel.equals(this.level);

    if (!statusChanged && !levelChanged) {
      return;
    }

    this.addDomainEvent(
      new VerificationApprovedEvent(
        this.id.value,
        this.publicId,
        this.identityPublicId,
        approvedRequest.publicId,
        approvedRequest.type,
        this.status,
        this.level,
        verifiedAt,
        reviewedByPublicId,
        correlationId,
      ),
    );
  }

  // ===========================================================================
  // Aggregate Audit
  // ===========================================================================

  private touchAggregate(at: Date): void {
    VerificationAggregate.ensureValidDate(
      at,
      'Verification aggregate audit timestamp must be valid.',
    );

    this.verification.setUpdatedAt(at);
  }

  // ===========================================================================
  // Correlation Guards
  // ===========================================================================

  private ensureCorrelationId(correlationId: string): void {
    VerificationAggregate.ensureCorrelationIdValue(correlationId);
  }

  private static ensureCorrelationIdValue(correlationId: string): void {
    if (
      typeof correlationId !== 'string' ||
      correlationId.trim().length === 0
    ) {
      throw new VerificationInvariantException(
        'Verification domain operation correlation ID is required.',
      );
    }
  }

  // ===========================================================================
  // Date Guards
  // ===========================================================================

  private static ensureValidDate(date: Date, message: string): void {
    if (!(date instanceof Date) || !Number.isFinite(date.getTime())) {
      throw new VerificationInvariantException(message);
    }
  }

  private static ensureExpirationAfter(
    verifiedAt: Date,
    expiresAt: Date | undefined,
    message: string,
  ): void {
    if (expiresAt === undefined) {
      return;
    }

    VerificationAggregate.ensureValidDate(
      expiresAt,
      'Verification expiration timestamp must be valid.',
    );

    if (expiresAt.getTime() <= verifiedAt.getTime()) {
      throw new VerificationInvariantException(message);
    }
  }
}

// -----------------------------------------------------------------------------
// Exported Types
// -----------------------------------------------------------------------------

export type { VerificationAggregateProps };
