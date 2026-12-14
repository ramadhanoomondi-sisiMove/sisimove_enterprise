// -----------------------------------------------------------------------------
// sisiMove — Platform Ownership Aggregate
// -----------------------------------------------------------------------------
//
// Aggregate boundary:
//
// PlatformOwnershipAggregate
// ├── PlatformOwnerEntity
// ├── PlatformOwnershipChangeRequestEntity[]
// └── PlatformOwnershipAuditEventEntity[]
//
// PlatformOwnerEntity is the aggregate root entity.
//
// Responsibilities:
//
// - Initialize the designated Platform Owner.
// - Maintain one authoritative Platform Owner record.
// - Manage exceptional ownership change requests.
// - Coordinate ownership request approval and rejection.
// - Coordinate ownership request cancellation.
// - Complete approved ownership transfers.
// - Coordinate exceptional ownership recovery.
// - Record ownership protection violations.
// - Maintain ownership audit history.
// - Emit ownership domain events.
// - Enforce aggregate-level consistency.
//
// Non-responsibilities:
//
// - Access Prisma or repositories.
// - Resolve Identity records.
// - Perform Identity status checks.
// - Perform application authorization.
// - Manage administrator permissions.
// - Execute external infrastructure operations.
//
// Identity verification and authorization belong to the application layer.
//
// Persistence belongs to infrastructure.
//
// -----------------------------------------------------------------------------

// =============================================================================
// Foundation
// =============================================================================

import { AggregateRoot } from '../../../../foundation/kernel/domain/aggregate-root';

// =============================================================================
// Entities
// =============================================================================

import { PlatformOwnerEntity } from '../entities/platform-owner.entity';

import { PlatformOwnershipChangeRequestEntity } from '../entities/platform-ownership-change-request.entity';

import { PlatformOwnershipAuditEventEntity } from '../entities/platform-ownership-audit-event.entity';

// =============================================================================
// Domain Events
// =============================================================================

import {
  PlatformOwnerInitializedEvent,
  PlatformOwnerIdentityUpdatedEvent,
  OwnershipChangeRequestedEvent,
  OwnershipChangeApprovedEvent,
  OwnershipChangeRejectedEvent,
  OwnershipChangeCancelledEvent,
  OwnershipTransferCompletedEvent,
  OwnershipRecoveryInitiatedEvent,
  OwnershipRecoveryCompletedEvent,
  OwnershipProtectionViolationEvent,
} from '../events';

// =============================================================================
// Domain Exceptions
// =============================================================================

import { PlatformOwnershipInvariantException } from '../exceptions/platform-ownership-invariant.exception';

import { PlatformOwnershipChangeRequestAlreadyExistsException } from '../exceptions/platform-ownership-change-request-already-exists.exception';

import { PlatformOwnershipChangeRequestNotFoundException } from '../exceptions/platform-ownership-change-request-not-found.exception';

// =============================================================================
// Value Objects
// =============================================================================

import type { PlatformOwnerPublicId } from '../value-objects/platform-owner-public-id.vo';

import { PlatformOwnerIdentityPublicId } from '../value-objects/platform-owner-identity-public-id.vo';

import { PlatformOwnerAppointedByPublicId } from '../value-objects/platform-owner-appointed-by-public-id.vo';

import { PlatformOwnershipActorPublicId } from '../value-objects/platform-ownership-actor-public-id.vo';

import { PlatformOwnershipChangeRequestPublicId } from '../value-objects/platform-ownership-change-request-public-id.vo';

import { PlatformOwnershipAuditEventType } from '../value-objects/platform-ownership-audit-event-type.vo';

import { PlatformOwnershipReason } from '../value-objects/platform-ownership-reason.vo';

// =============================================================================
// Creation Props
// =============================================================================

/**
 * Business inputs required to initialize Platform Ownership.
 */
export interface CreatePlatformOwnershipAggregateProps {
  ownerIdentityPublicId: PlatformOwnerIdentityPublicId;

  appointedByIdentityPublicId?: PlatformOwnerAppointedByPublicId | undefined;
}

// =============================================================================
// Aggregate Props
// =============================================================================

/**
 * Internal state owned by the Platform Ownership aggregate.
 */
export interface PlatformOwnershipAggregateProps {
  owner: PlatformOwnerEntity;

  changeRequests: PlatformOwnershipChangeRequestEntity[];

  auditEvents: PlatformOwnershipAuditEventEntity[];
}

// =============================================================================
// Aggregate
// =============================================================================

export class PlatformOwnershipAggregate extends AggregateRoot<
  PlatformOwnershipAggregateProps,
  PlatformOwnerPublicId
> {
  // ===========================================================================
  // Constructor
  // ===========================================================================

  private constructor(props: PlatformOwnershipAggregateProps) {
    super(props, props.owner.id, props.owner.publicId);
  }

  // ===========================================================================
  // Factory — Create
  // ===========================================================================

  /**
   * Initializes the designated SisiMove Platform Owner.
   *
   * This is the initial provisioning operation.
   *
   * Initial provisioning must be protected by the application provisioning
   * workflow and database uniqueness constraints.
   */
  public static create(
    props: CreatePlatformOwnershipAggregateProps,
    correlationId: string,
    causationId?: string,
  ): PlatformOwnershipAggregate {
    this.ensureCreationProps(props);
    this.ensureCorrelationId(correlationId);

    const appointedAt = new Date();

    const owner = PlatformOwnerEntity.create(
      props.ownerIdentityPublicId,
      props.appointedByIdentityPublicId,
      appointedAt,
    );

    const aggregate = new PlatformOwnershipAggregate({
      owner,
      changeRequests: [],
      auditEvents: [],
    });

    aggregate.ensureAggregateConsistency();

    aggregate.addDomainEvent(
      new PlatformOwnerInitializedEvent(
        aggregate.id.value,
        aggregate.publicId,
        owner.ownerIdentityPublicId,
        owner.appointedAt,
        owner.appointedByIdentityPublicId,
        correlationId,
        causationId,
      ),
    );

    aggregate.recordAuditEvent(
      'OWNER_INITIALIZED',
      props.appointedByIdentityPublicId !== undefined
        ? new PlatformOwnershipActorPublicId(
            props.appointedByIdentityPublicId.value,
          )
        : undefined,
      undefined,
      owner.ownerIdentityPublicId,
    );

    return aggregate;
  }

  // ===========================================================================
  // Factory — Rehydrate
  // ===========================================================================

  /**
   * Rehydrates an existing Platform Ownership aggregate.
   *
   * Rehydration never emits domain events.
   */
  public static rehydrate(
    owner: PlatformOwnerEntity,
    changeRequests: PlatformOwnershipChangeRequestEntity[] = [],
    auditEvents: PlatformOwnershipAuditEventEntity[] = [],
  ): PlatformOwnershipAggregate {
    if (!(owner instanceof PlatformOwnerEntity)) {
      throw new PlatformOwnershipInvariantException(
        'Platform Owner entity is required for aggregate rehydration.',
      );
    }

    if (!Array.isArray(changeRequests)) {
      throw new PlatformOwnershipInvariantException(
        'Platform Ownership change request collection must be an array.',
      );
    }

    if (!Array.isArray(auditEvents)) {
      throw new PlatformOwnershipInvariantException(
        'Platform Ownership audit event collection must be an array.',
      );
    }

    const aggregate = new PlatformOwnershipAggregate({
      owner,
      changeRequests: [...changeRequests],
      auditEvents: [...auditEvents],
    });

    aggregate.ensureAggregateConsistency();

    return aggregate;
  }

  // ===========================================================================
  // Aggregate Identity
  // ===========================================================================

  public override get id(): typeof this.owner.id {
    return this.owner.id;
  }

  public override get publicId(): typeof this.owner.publicId {
    return this.owner.publicId;
  }

  // ===========================================================================
  // Aggregate State
  // ===========================================================================

  public get owner(): PlatformOwnerEntity {
    return this.props.owner;
  }

  public get changeRequests(): readonly PlatformOwnershipChangeRequestEntity[] {
    return this.props.changeRequests;
  }

  public get auditEvents(): readonly PlatformOwnershipAuditEventEntity[] {
    return this.props.auditEvents;
  }

  // ===========================================================================
  // Owner Queries
  // ===========================================================================

  public get ownerIdentityPublicId(): PlatformOwnerIdentityPublicId {
    return this.owner.ownerIdentityPublicId;
  }

  public isOwner(identityPublicId: PlatformOwnerIdentityPublicId): boolean {
    return this.owner.belongsToIdentity(identityPublicId);
  }

  // ===========================================================================
  // Change Request Queries
  // ===========================================================================

  public findChangeRequest(
    publicId: PlatformOwnershipChangeRequestPublicId,
  ): PlatformOwnershipChangeRequestEntity | undefined {
    if (!(publicId instanceof PlatformOwnershipChangeRequestPublicId)) {
      throw new PlatformOwnershipInvariantException(
        'Ownership change request public ID is required.',
      );
    }

    return this.props.changeRequests.find((request) =>
      request.publicId.equals(publicId),
    );
  }

  public getPendingChangeRequests(): PlatformOwnershipChangeRequestEntity[] {
    return this.props.changeRequests.filter((request) => request.isPending);
  }

  public getApprovedChangeRequests(): PlatformOwnershipChangeRequestEntity[] {
    return this.props.changeRequests.filter((request) => request.isApproved);
  }

  // ===========================================================================
  // Ownership Change — Request
  // ===========================================================================

  public requestOwnershipChange(
    proposedOwnerIdentityPublicId: PlatformOwnerIdentityPublicId,
    requestedByIdentityPublicId: PlatformOwnershipActorPublicId,
    reason: PlatformOwnershipReason,
    correlationId: string,
    expiresAt?: Date,
    metadata?: Record<string, unknown>,
    causationId?: string,
  ): PlatformOwnershipChangeRequestEntity {
    this.ensureCorrelationId(correlationId);

    this.ensureOwnerIdentityPublicId(proposedOwnerIdentityPublicId);
    this.ensureActorPublicId(requestedByIdentityPublicId);

    if (!(reason instanceof PlatformOwnershipReason)) {
      throw new PlatformOwnershipInvariantException(
        'Ownership change reason is required.',
      );
    }

    if (this.ownerIdentityPublicId.equals(proposedOwnerIdentityPublicId)) {
      throw new PlatformOwnershipInvariantException(
        'The proposed owner is already the designated Platform Owner.',
      );
    }

    const existingRequest = this.props.changeRequests.find(
      (request) =>
        request.proposedOwnerIdentityPublicId.equals(
          proposedOwnerIdentityPublicId,
        ) &&
        (request.isPending || request.isApproved),
    );

    if (existingRequest !== undefined) {
      throw new PlatformOwnershipChangeRequestAlreadyExistsException(
        'An active ownership change request already exists for this proposed owner.',
      );
    }

    const requestedAt = new Date();

    const request = PlatformOwnershipChangeRequestEntity.create(
      this.ownerIdentityPublicId,
      proposedOwnerIdentityPublicId,
      requestedByIdentityPublicId,
      reason,
      expiresAt,
      metadata,
      requestedAt,
    );

    this.props.changeRequests.push(request);

    this.addDomainEvent(
      new OwnershipChangeRequestedEvent(
        this.id.value,
        request.publicId,
        request.currentOwnerIdentityPublicId,
        request.proposedOwnerIdentityPublicId,
        request.requestedByIdentityPublicId,
        request.reason,
        requestedAt,
        request.expiresAt,
        correlationId,
        causationId,
      ),
    );

    this.recordAuditEvent(
      'OWNERSHIP_CHANGE_REQUESTED',
      requestedByIdentityPublicId,
      reason.toString(),
      undefined,
      request.publicId,
    );

    return request;
  }

  // ===========================================================================
  // Ownership Change — Approval
  // ===========================================================================

  public approveOwnershipChange(
    requestPublicId: PlatformOwnershipChangeRequestPublicId,
    reviewedByIdentityPublicId: PlatformOwnershipActorPublicId,
    correlationId: string,
    reviewedAt: Date = new Date(),
    causationId?: string,
  ): void {
    this.ensureCorrelationId(correlationId);
    this.ensureActorPublicId(reviewedByIdentityPublicId);

    const request = this.getRequiredChangeRequest(requestPublicId);

    this.ensureRequestReferencesCurrentOwner(request);

    request.approve(reviewedByIdentityPublicId, reviewedAt);
    request.setUpdatedAt(reviewedAt);

    this.addDomainEvent(
      new OwnershipChangeApprovedEvent(
        this.id.value,
        request.publicId,
        request.currentOwnerIdentityPublicId,
        request.proposedOwnerIdentityPublicId,
        reviewedByIdentityPublicId,
        reviewedAt,
        correlationId,
        causationId,
      ),
    );

    this.recordAuditEvent(
      'OWNERSHIP_CHANGE_APPROVED',
      reviewedByIdentityPublicId,
      undefined,
      undefined,
      request.publicId,
    );
  }

  // ===========================================================================
  // Ownership Change — Rejection
  // ===========================================================================

  public rejectOwnershipChange(
    requestPublicId: PlatformOwnershipChangeRequestPublicId,
    reviewedByIdentityPublicId: PlatformOwnershipActorPublicId,
    rejectionReason: string,
    correlationId: string,
    reviewedAt: Date = new Date(),
    causationId?: string,
  ): void {
    this.ensureCorrelationId(correlationId);
    this.ensureActorPublicId(reviewedByIdentityPublicId);

    const request = this.getRequiredChangeRequest(requestPublicId);

    this.ensureRequestReferencesCurrentOwner(request);

    request.reject(reviewedByIdentityPublicId, rejectionReason, reviewedAt);

    request.setUpdatedAt(reviewedAt);

    this.addDomainEvent(
      new OwnershipChangeRejectedEvent(
        this.id.value,
        request.publicId,
        request.currentOwnerIdentityPublicId,
        request.proposedOwnerIdentityPublicId,
        reviewedByIdentityPublicId,
        rejectionReason,
        reviewedAt,
        correlationId,
        causationId,
      ),
    );

    this.recordAuditEvent(
      'OWNERSHIP_CHANGE_REJECTED',
      reviewedByIdentityPublicId,
      rejectionReason,
      undefined,
      request.publicId,
    );
  }

  // ===========================================================================
  // Ownership Change — Cancellation
  // ===========================================================================

  public cancelOwnershipChange(
    requestPublicId: PlatformOwnershipChangeRequestPublicId,
    cancelledByIdentityPublicId: PlatformOwnershipActorPublicId,
    cancellationReason: string,
    correlationId: string,
    cancelledAt: Date = new Date(),
    causationId?: string,
  ): void {
    this.ensureCorrelationId(correlationId);
    this.ensureActorPublicId(cancelledByIdentityPublicId);

    const request = this.getRequiredChangeRequest(requestPublicId);

    this.ensureRequestReferencesCurrentOwner(request);

    request.cancel();
    request.setUpdatedAt(cancelledAt);

    this.addDomainEvent(
      new OwnershipChangeCancelledEvent(
        this.id.value,
        request.publicId,
        request.currentOwnerIdentityPublicId,
        request.proposedOwnerIdentityPublicId,
        cancelledByIdentityPublicId,
        cancellationReason,
        cancelledAt,
        correlationId,
        causationId,
      ),
    );

    this.recordAuditEvent(
      'OWNERSHIP_CHANGE_CANCELLED',
      cancelledByIdentityPublicId,
      cancellationReason,
      undefined,
      request.publicId,
    );
  }

  // ===========================================================================
  // Ownership Change — Completion
  // ===========================================================================

  /**
   * Completes an approved ownership transfer.
   *
   * The existing Platform Owner record retains its internal and public IDs.
   *
   * The application layer must authorize the operation and persist the
   * aggregate transactionally.
   */
  public completeOwnershipTransfer(
    requestPublicId: PlatformOwnershipChangeRequestPublicId,
    completedByIdentityPublicId: PlatformOwnershipActorPublicId,
    reason: string,
    correlationId: string,
    completedAt: Date = new Date(),
    causationId?: string,
  ): void {
    this.ensureCorrelationId(correlationId);
    this.ensureActorPublicId(completedByIdentityPublicId);

    const request = this.getRequiredChangeRequest(requestPublicId);

    this.ensureRequestReferencesCurrentOwner(request);

    if (!request.isApproved) {
      throw new PlatformOwnershipInvariantException(
        'Only an approved ownership change request can complete a transfer.',
      );
    }

    const previousOwnerIdentityPublicId = this.ownerIdentityPublicId;

    const newOwnerIdentityPublicId = request.proposedOwnerIdentityPublicId;

    const nextOwner = this.reconstructOwner(
      newOwnerIdentityPublicId,
      completedByIdentityPublicId,
      completedAt,
    );

    // Complete the request before replacing the aggregate owner reference.
    request.complete(completedAt);
    request.setUpdatedAt(completedAt);

    this.props.owner = nextOwner;

    this.addDomainEvent(
      new OwnershipTransferCompletedEvent(
        this.id.value,
        this.publicId,
        request.publicId,
        previousOwnerIdentityPublicId,
        newOwnerIdentityPublicId,
        completedByIdentityPublicId,
        completedAt,
        reason,
        correlationId,
        causationId,
      ),
    );

    this.recordAuditEvent(
      'OWNERSHIP_TRANSFER_COMPLETED',
      completedByIdentityPublicId,
      reason,
      previousOwnerIdentityPublicId,
      request.publicId,
      newOwnerIdentityPublicId,
    );
  }

  // ===========================================================================
  // Ownership Recovery — Initiation
  // ===========================================================================

  public initiateOwnershipRecovery(
    initiatedByIdentityPublicId: PlatformOwnershipActorPublicId,
    reason: string,
    correlationId: string,
    initiatedAt: Date = new Date(),
    causationId?: string,
  ): void {
    this.ensureCorrelationId(correlationId);
    this.ensureActorPublicId(initiatedByIdentityPublicId);

    if (this.isRecoveryInProgress()) {
      throw new PlatformOwnershipInvariantException(
        'An ownership recovery process is already in progress.',
      );
    }

    this.addDomainEvent(
      new OwnershipRecoveryInitiatedEvent(
        this.id.value,
        this.publicId,
        this.ownerIdentityPublicId,
        initiatedByIdentityPublicId,
        reason,
        initiatedAt,
        correlationId,
        causationId,
      ),
    );

    this.recordAuditEvent(
      'OWNERSHIP_RECOVERY_INITIATED',
      initiatedByIdentityPublicId,
      reason,
    );
  }

  // ===========================================================================
  // Ownership Recovery — Completion
  // ===========================================================================

  public completeOwnershipRecovery(
    recoveredOwnerIdentityPublicId: PlatformOwnerIdentityPublicId,
    completedByIdentityPublicId: PlatformOwnershipActorPublicId,
    reason: string,
    correlationId: string,
    completedAt: Date = new Date(),
    causationId?: string,
  ): void {
    this.ensureCorrelationId(correlationId);
    this.ensureOwnerIdentityPublicId(recoveredOwnerIdentityPublicId);
    this.ensureActorPublicId(completedByIdentityPublicId);

    if (!this.isRecoveryInProgress()) {
      throw new PlatformOwnershipInvariantException(
        'Ownership recovery must be initiated before it can be completed.',
      );
    }

    const previousOwnerIdentityPublicId = this.ownerIdentityPublicId;

    const nextOwner = this.reconstructOwner(
      recoveredOwnerIdentityPublicId,
      completedByIdentityPublicId,
      completedAt,
    );

    this.props.owner = nextOwner;

    this.addDomainEvent(
      new OwnershipRecoveryCompletedEvent(
        this.id.value,
        this.publicId,
        previousOwnerIdentityPublicId,
        recoveredOwnerIdentityPublicId,
        completedByIdentityPublicId,
        reason,
        completedAt,
        correlationId,
        causationId,
      ),
    );

    if (!previousOwnerIdentityPublicId.equals(recoveredOwnerIdentityPublicId)) {
      this.addDomainEvent(
        new PlatformOwnerIdentityUpdatedEvent(
          this.id.value,
          this.publicId,
          previousOwnerIdentityPublicId,
          recoveredOwnerIdentityPublicId,
          completedAt,
          completedByIdentityPublicId,
          reason,
          correlationId,
          causationId,
        ),
      );
    }

    this.recordAuditEvent(
      'OWNERSHIP_RECOVERY_COMPLETED',
      completedByIdentityPublicId,
      reason,
      previousOwnerIdentityPublicId,
      undefined,
      recoveredOwnerIdentityPublicId,
    );
  }

  // ===========================================================================
  // Protection Violations
  // ===========================================================================

  public recordProtectionViolation(
    attemptedByIdentityPublicId: PlatformOwnershipActorPublicId | undefined,
    attemptedOperation: string,
    violationReason: string,
    correlationId: string,
    occurredAt: Date = new Date(),
    causationId?: string,
  ): void {
    this.ensureCorrelationId(correlationId);

    if (attemptedByIdentityPublicId !== undefined) {
      this.ensureActorPublicId(attemptedByIdentityPublicId);
    }

    this.addDomainEvent(
      new OwnershipProtectionViolationEvent(
        this.id.value,
        this.publicId,
        attemptedByIdentityPublicId,
        attemptedOperation,
        violationReason,
        occurredAt,
        correlationId,
        causationId,
      ),
    );

    this.recordAuditEvent(
      'OWNERSHIP_PROTECTION_VIOLATION',
      attemptedByIdentityPublicId,
      violationReason,
      undefined,
      undefined,
      undefined,
      {
        attemptedOperation,
      },
    );
  }

  // ===========================================================================
  // Recovery State
  // ===========================================================================

  /**
   * Determines whether the latest recovery lifecycle event represents
   * an initiated but not yet completed recovery.
   *
   * This is derived from the persisted audit history, not transient state.
   */
  public isRecoveryInProgress(): boolean {
    for (let index = this.props.auditEvents.length - 1; index >= 0; index--) {
      const event = this.props.auditEvents[index];

      // Protect against an undefined array lookup under strict indexing.
      if (event === undefined) {
        continue;
      }

      if (event.type.value === 'OWNERSHIP_RECOVERY_INITIATED') {
        return true;
      }

      if (event.type.value === 'OWNERSHIP_RECOVERY_COMPLETED') {
        return false;
      }
    }

    return false;
  }
  // ===========================================================================
  // Owner Reconstruction
  // ===========================================================================

  /**
   * Reconstructs the existing Platform Owner record with updated ownership.
   *
   * The aggregate root identity remains unchanged.
   */
  private reconstructOwner(
    ownerIdentityPublicId: PlatformOwnerIdentityPublicId,
    appointedByIdentityPublicId: PlatformOwnershipActorPublicId,
    appointedAt: Date,
  ): PlatformOwnerEntity {
    return PlatformOwnerEntity.rehydrate(
      {
        ownerIdentityPublicId,

        appointedAt,

        appointedByIdentityPublicId: new PlatformOwnerAppointedByPublicId(
          appointedByIdentityPublicId.value,
        ),

        version: this.owner.version + 1,

        createdAt: this.owner.createdAt,

        updatedAt: appointedAt,
      },
      this.owner.id,
      this.owner.publicId,
    );
  }

  // ===========================================================================
  // Audit Recording
  // ===========================================================================

  private recordAuditEvent(
    type: string,
    actorIdentityPublicId?: PlatformOwnershipActorPublicId,
    reason?: string,
    previousOwnerIdentityPublicId?: PlatformOwnerIdentityPublicId,
    changeRequestPublicId?: PlatformOwnershipChangeRequestPublicId,
    newOwnerIdentityPublicId?: PlatformOwnerIdentityPublicId,
    metadata?: Record<string, unknown>,
  ): void {
    this.props.auditEvents.push(
      PlatformOwnershipAuditEventEntity.create({
        type: PlatformOwnershipAuditEventType.create(type),

        actorIdentityPublicId,

        previousOwnerIdentityPublicId,

        newOwnerIdentityPublicId,

        changeRequestPublicId,

        reason:
          reason !== undefined
            ? PlatformOwnershipReason.create(reason)
            : undefined,

        metadata,

        createdAt: new Date(),
      }),
    );
  }

  // ===========================================================================
  // Change Request Resolution
  // ===========================================================================

  private getRequiredChangeRequest(
    publicId: PlatformOwnershipChangeRequestPublicId,
  ): PlatformOwnershipChangeRequestEntity {
    if (!(publicId instanceof PlatformOwnershipChangeRequestPublicId)) {
      throw new PlatformOwnershipInvariantException(
        'Ownership change request public ID is required.',
      );
    }

    const request = this.findChangeRequest(publicId);

    if (request === undefined) {
      throw new PlatformOwnershipChangeRequestNotFoundException(
        `Ownership change request ${publicId.value} was not found.`,
      );
    }

    return request;
  }

  private ensureRequestReferencesCurrentOwner(
    request: PlatformOwnershipChangeRequestEntity,
  ): void {
    if (
      !request.currentOwnerIdentityPublicId.equals(this.ownerIdentityPublicId)
    ) {
      throw new PlatformOwnershipInvariantException(
        'Ownership change request references an outdated Platform Owner.',
      );
    }
  }

  // ===========================================================================
  // Aggregate Consistency
  // ===========================================================================

  private ensureAggregateConsistency(): void {
    if (!(this.owner instanceof PlatformOwnerEntity)) {
      throw new PlatformOwnershipInvariantException(
        'Platform Ownership aggregate must contain a valid Platform Owner.',
      );
    }

    if (!Array.isArray(this.props.changeRequests)) {
      throw new PlatformOwnershipInvariantException(
        'Platform Ownership change requests must be an array.',
      );
    }

    if (!Array.isArray(this.props.auditEvents)) {
      throw new PlatformOwnershipInvariantException(
        'Platform Ownership audit events must be an array.',
      );
    }

    const requestIds = new Set<string>();

    for (const request of this.props.changeRequests) {
      if (!(request instanceof PlatformOwnershipChangeRequestEntity)) {
        throw new PlatformOwnershipInvariantException(
          'Platform Ownership aggregate contains an invalid change request.',
        );
      }

      if (requestIds.has(request.publicId.value)) {
        throw new PlatformOwnershipInvariantException(
          'Platform Ownership aggregate contains duplicate change request IDs.',
        );
      }

      requestIds.add(request.publicId.value);
    }

    const auditIds = new Set<string>();

    for (const event of this.props.auditEvents) {
      if (!(event instanceof PlatformOwnershipAuditEventEntity)) {
        throw new PlatformOwnershipInvariantException(
          'Platform Ownership aggregate contains an invalid audit event.',
        );
      }

      if (auditIds.has(event.publicId.value)) {
        throw new PlatformOwnershipInvariantException(
          'Platform Ownership aggregate contains duplicate audit event IDs.',
        );
      }

      auditIds.add(event.publicId.value);
    }
  }

  // ===========================================================================
  // Guards
  // ===========================================================================

  private static ensureCreationProps(
    props: CreatePlatformOwnershipAggregateProps,
  ): void {
    if (props === undefined || props === null) {
      throw new PlatformOwnershipInvariantException(
        'Platform Ownership creation properties are required.',
      );
    }

    if (
      !(props.ownerIdentityPublicId instanceof PlatformOwnerIdentityPublicId)
    ) {
      throw new PlatformOwnershipInvariantException(
        'A valid initial Platform Owner Identity public ID is required.',
      );
    }

    if (
      props.appointedByIdentityPublicId !== undefined &&
      !(
        props.appointedByIdentityPublicId instanceof
        PlatformOwnerAppointedByPublicId
      )
    ) {
      throw new PlatformOwnershipInvariantException(
        'Platform Owner appointing Identity public ID is invalid.',
      );
    }
  }

  private ensureOwnerIdentityPublicId(
    value: PlatformOwnerIdentityPublicId,
  ): void {
    if (!(value instanceof PlatformOwnerIdentityPublicId)) {
      throw new PlatformOwnershipInvariantException(
        'A valid Platform Owner Identity public ID is required.',
      );
    }
  }

  private ensureActorPublicId(value: PlatformOwnershipActorPublicId): void {
    if (!(value instanceof PlatformOwnershipActorPublicId)) {
      throw new PlatformOwnershipInvariantException(
        'A valid Platform Ownership actor public ID is required.',
      );
    }
  }

  private static ensureCorrelationId(value: string): void {
    if (value === undefined || value === null || value.trim().length === 0) {
      throw new PlatformOwnershipInvariantException(
        'Platform Ownership correlation ID is required.',
      );
    }
  }

  private ensureCorrelationId(value: string): void {
    PlatformOwnershipAggregate.ensureCorrelationId(value);
  }
}
