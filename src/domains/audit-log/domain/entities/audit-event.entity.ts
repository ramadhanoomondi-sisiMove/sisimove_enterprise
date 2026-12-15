// -----------------------------------------------------------------------------
// Audit Log — Audit Event Entity
// -----------------------------------------------------------------------------
//
// Represents a normalized, read-only SisiMove Audit Event.
//
// Responsibilities:
//
// - Maintain the internal audit event identity.
// - Maintain the public audit event identity.
// - Maintain event classification.
// - Maintain the originating event source.
// - Maintain actor identity.
// - Maintain event identification.
// - Maintain aggregate identification.
// - Maintain correlation and causation references.
// - Maintain the event occurrence timestamp.
// - Enforce entity-level audit event invariants.
//
// This entity does NOT:
//
// - create or modify persisted audit records;
// - delete audit records;
// - access Prisma;
// - access repositories;
// - expose unrestricted source event payloads;
// - perform audit event queries;
// - perform authorization.
//
// Audit Log query orchestration belongs to the application layer.
//
// Persistence belongs to infrastructure.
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

import { AuditEventInvariantException } from '../exceptions/audit-event-invariant.exception';

// -----------------------------------------------------------------------------
// Value Objects
// -----------------------------------------------------------------------------

import { AuditEventPublicId } from '../value-objects/audit-event-public-id.vo';

import { AuditEventCategory } from '../value-objects/audit-event-category.vo';

import { AuditEventSource } from '../value-objects/audit-event-source.vo';

import { AuditEventActorPublicId } from '../value-objects/audit-event-actor-public-id.vo';

import { AuditEventName } from '../value-objects/audit-event-name.vo';

import { AuditEventAggregateId } from '../value-objects/audit-event-aggregate-id.vo';

import { AuditEventAggregateType } from '../value-objects/audit-event-aggregate-type.vo';

import { AuditEventCorrelationId } from '../value-objects/audit-event-correlation-id.vo';

import { AuditEventCausationId } from '../value-objects/audit-event-causation-id.vo';

import { AuditEventTimestamp } from '../value-objects/audit-event-timestamp.vo';

// =============================================================================
// Props
// =============================================================================

export interface AuditEventProps {
  /**
   * Event category.
   */
  category: AuditEventCategory;

  /**
   * Original audit event source.
   */
  source: AuditEventSource;

  /**
   * Public ID of the actor responsible for the event.
   */
  actorPublicId: AuditEventActorPublicId | undefined;

  /**
   * Name identifying the original event.
   */
  eventName: AuditEventName;

  /**
   * Original aggregate identity.
   */
  aggregateId: AuditEventAggregateId | undefined;

  /**
   * Original aggregate type.
   */
  aggregateType: AuditEventAggregateType | undefined;

  /**
   * Correlation reference linking related events.
   */
  correlationId: AuditEventCorrelationId | undefined;

  /**
   * Causation reference identifying the preceding event.
   */
  causationId: AuditEventCausationId | undefined;

  /**
   * Date and time the original event occurred.
   */
  occurredAt: AuditEventTimestamp;
}

// =============================================================================
// Entity
// =============================================================================

export class AuditEventEntity extends Entity<
  AuditEventProps,
  AuditEventPublicId
> {
  // ===========================================================================
  // Constructor
  // ===========================================================================

  public constructor(
    props: AuditEventProps,
    id?: UniqueEntityId,
    publicId?: AuditEventPublicId,
  ) {
    super(props, id, publicId);
  }

  // ===========================================================================
  // Factory
  // ===========================================================================

  /**
   * Creates a normalized Audit Event entity.
   *
   * The public identity must originate from the source audit record.
   *
   * Supported source identities:
   * - StoredEvent.eventId
   * - PlatformOwnershipAuditEvent.publicId
   *
   * A new internal identity is generated for the normalized entity.
   *
   * This factory does not persist or modify audit records.
   */
  public static create(
    props: AuditEventProps,
    publicId: AuditEventPublicId,
  ): AuditEventEntity {
    AuditEventEntity.ensurePublicId(publicId);

    AuditEventEntity.validateProps(props);

    return new AuditEventEntity(props, new UniqueEntityId(), publicId);
  }

  // ===========================================================================
  // Rehydration
  // ===========================================================================

  /**
   * Rehydrates an existing Audit Event entity.
   *
   * Rehydration preserves the identities supplied by persistence.
   *
   * It does not create, update or delete audit records.
   */
  public static rehydrate(
    props: AuditEventProps,
    id: UniqueEntityId,
    publicId: AuditEventPublicId,
  ): AuditEventEntity {
    if (!(id instanceof UniqueEntityId)) {
      throw new AuditEventInvariantException(
        'Audit Event internal identity is required for rehydration.',
      );
    }

    AuditEventEntity.ensurePublicId(publicId);

    AuditEventEntity.validateProps(props);

    return new AuditEventEntity(props, id, publicId);
  }

  // ===========================================================================
  // Identity
  // ===========================================================================

  /**
   * Public identity of the Audit Event.
   */
  public override get publicId(): AuditEventPublicId {
    return super.publicId;
  }

  /**
   * Internal identity of the Audit Event.
   */
  public override get id(): UniqueEntityId {
    return super.id;
  }

  // ===========================================================================
  // Classification
  // ===========================================================================

  public get category(): AuditEventCategory {
    return this.props.category;
  }

  public get source(): AuditEventSource {
    return this.props.source;
  }

  // ===========================================================================
  // Actor
  // ===========================================================================

  public get actorPublicId(): AuditEventActorPublicId | undefined {
    return this.props.actorPublicId;
  }

  public hasActor(): boolean {
    return this.props.actorPublicId !== undefined;
  }

  // ===========================================================================
  // Event Identification
  // ===========================================================================

  public get eventName(): AuditEventName {
    return this.props.eventName;
  }

  // ===========================================================================
  // Aggregate
  // ===========================================================================

  public get aggregateId(): AuditEventAggregateId | undefined {
    return this.props.aggregateId;
  }

  public get aggregateType(): AuditEventAggregateType | undefined {
    return this.props.aggregateType;
  }

  public hasAggregate(): boolean {
    return (
      this.props.aggregateId !== undefined ||
      this.props.aggregateType !== undefined
    );
  }

  // ===========================================================================
  // Event Relationships
  // ===========================================================================

  public get correlationId(): AuditEventCorrelationId | undefined {
    return this.props.correlationId;
  }

  public get causationId(): AuditEventCausationId | undefined {
    return this.props.causationId;
  }

  public hasCorrelation(): boolean {
    return this.props.correlationId !== undefined;
  }

  public hasCausation(): boolean {
    return this.props.causationId !== undefined;
  }

  // ===========================================================================
  // Timestamp
  // ===========================================================================

  public get occurredAt(): AuditEventTimestamp {
    return this.props.occurredAt;
  }

  // ===========================================================================
  // Source Predicates
  // ===========================================================================

  public isStoredEvent(): boolean {
    return this.props.source.value === 'STORED_EVENT';
  }

  public isPlatformOwnershipEvent(): boolean {
    return this.props.source.value === 'PLATFORM_OWNERSHIP';
  }

  // ===========================================================================
  // Category Predicates
  // ===========================================================================

  public isDomainEvent(): boolean {
    return this.props.category.value === 'DOMAIN';
  }

  public isIntegrationEvent(): boolean {
    return this.props.category.value === 'INTEGRATION';
  }

  public isSecurityEvent(): boolean {
    return this.props.category.value === 'SECURITY';
  }

  public isPlatformOwnershipCategory(): boolean {
    return this.props.category.value === 'PLATFORM_OWNERSHIP';
  }

  // ===========================================================================
  // Invariants
  // ===========================================================================

  /**
   * Validates all Audit Event entity-level invariants.
   */
  private static validateProps(props: AuditEventProps): void {
    if (props === undefined || props === null) {
      throw new AuditEventInvariantException(
        'Audit Event properties are required.',
      );
    }

    // Category

    if (!(props.category instanceof AuditEventCategory)) {
      throw new AuditEventInvariantException(
        'Audit Event category is required and must be valid.',
      );
    }

    // Source

    if (!(props.source instanceof AuditEventSource)) {
      throw new AuditEventInvariantException(
        'Audit Event source is required and must be valid.',
      );
    }

    // Event Name

    if (!(props.eventName instanceof AuditEventName)) {
      throw new AuditEventInvariantException(
        'Audit Event name is required and must be valid.',
      );
    }

    // Timestamp

    if (!(props.occurredAt instanceof AuditEventTimestamp)) {
      throw new AuditEventInvariantException(
        'Audit Event occurrence timestamp is required and must be valid.',
      );
    }

    // Actor

    if (
      props.actorPublicId !== undefined &&
      !(props.actorPublicId instanceof AuditEventActorPublicId)
    ) {
      throw new AuditEventInvariantException(
        'Audit Event actor public ID is invalid.',
      );
    }

    // Aggregate ID

    if (
      props.aggregateId !== undefined &&
      !(props.aggregateId instanceof AuditEventAggregateId)
    ) {
      throw new AuditEventInvariantException(
        'Audit Event aggregate ID is invalid.',
      );
    }

    // Aggregate Type

    if (
      props.aggregateType !== undefined &&
      !(props.aggregateType instanceof AuditEventAggregateType)
    ) {
      throw new AuditEventInvariantException(
        'Audit Event aggregate type is invalid.',
      );
    }

    // Correlation ID

    if (
      props.correlationId !== undefined &&
      !(props.correlationId instanceof AuditEventCorrelationId)
    ) {
      throw new AuditEventInvariantException(
        'Audit Event correlation ID is invalid.',
      );
    }

    // Causation ID

    if (
      props.causationId !== undefined &&
      !(props.causationId instanceof AuditEventCausationId)
    ) {
      throw new AuditEventInvariantException(
        'Audit Event causation ID is invalid.',
      );
    }
  }

  // ===========================================================================
  // Public Identity Guard
  // ===========================================================================

  private static ensurePublicId(publicId: AuditEventPublicId): void {
    if (!(publicId instanceof AuditEventPublicId)) {
      throw new AuditEventInvariantException(
        'Audit Event public identity is required and must be valid.',
      );
    }
  }
}
