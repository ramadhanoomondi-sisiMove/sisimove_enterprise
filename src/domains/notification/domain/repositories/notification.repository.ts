import type { NotificationAggregate } from '../aggregates/notification.aggregate';
import type { NotificationEntity } from '../entities/notification.entity';

import type { NotificationPublicId } from '../value-objects/notification-public-id.vo';
import type { NotificationStatus } from '../value-objects/notification-status.vo';
import type { NotificationMemberPublicId } from '../value-objects/notification-member-public-id.vo';

import type { UniqueEntityId } from '../../../../foundation/kernel/domain/unique-entity-id';

// =============================================================================
// Notification Repository
// =============================================================================
//
// Repository contract for the Notification aggregate.
//
// Aggregate boundary:
//
// NotificationAggregate
// ├── NotificationEntity
// └── NotificationDeliveryEntity[]
//
// NotificationEntity is the aggregate root.
// NotificationDeliveryEntity instances are child entities.
//
// The repository persists and rehydrates the complete aggregate boundary.
// NotificationDeliveryEntity must never be persisted as an independent
// aggregate.
//
// Architectural responsibilities:
//
// - persist and retrieve Notification aggregates;
// - retrieve Notification root entities;
// - query by public and internal identity;
// - query by recipient, status, source event and referenced resource;
// - support persistence existence checks;
// - preserve aggregate and delivery identities;
// - preserve delivery ownership.
//
// The repository does NOT:
//
// - depend on Prisma or ORM-generated types;
// - load or validate Identity aggregates;
// - authorize operations;
// - decide notification or delivery policy;
// - implement aggregate lifecycle rules;
// - communicate with external delivery providers;
// - send or deliver notifications.
//
// Cross-domain recipient references remain opaque:
//
// NotificationMemberPublicId -> Identity.publicId
//
// There is intentionally no Identity aggregate relationship here.
//
// Internal aggregate relationship:
//
// NotificationDeliveryEntity.notificationId -> NotificationEntity.id
//
// This relationship must be preserved during persistence and rehydration.
//
// Rehydration must not emit domain events.
//
// Transaction ownership:
//
// The contract does not prescribe a transaction implementation.
// Infrastructure repositories must participate in the application's
// transaction context and must not independently create transactions when
// an ambient Unit of Work is active.
//
// Idempotency:
//
// The optional idempotency key is persistence/application metadata.
// It is not a Notification domain value object.
// An ordinary save without an explicitly supplied key must preserve any
// existing persisted idempotency key.
//
// =============================================================================

/**
 * Reliability boundary:
 *
 * - Notification acknowledgement state is owned by NotificationEntity.
 * - Delivery retry state is owned by NotificationDeliveryEntity.
 * - Both are persisted and rehydrated through NotificationAggregate.
 * - Delivery children are never independently saved as aggregate roots.
 *
 * Idempotency implementation guidance:
 *
 * `createIfAbsent` must be protected by a database uniqueness constraint on
 * the persisted idempotency key. A read-before-write check alone is not
 * concurrency-safe. If a concurrent insert wins, the implementation should
 * load and return the already-persisted aggregate for that key.
 *
 * These are implementation constraints for infrastructure adapters; this
 * domain contract remains independent of Prisma and transaction technology.
 */

export interface NotificationRepository {
  // ===========================================================================
  // Persistence
  // ===========================================================================

  /**
   * Persists the complete Notification aggregate.
   *
   * The Notification root and all NotificationDelivery children must be
   * persisted as one aggregate persistence operation.
   *
   * @param aggregate Complete Notification aggregate.
   * @param idempotencyKey Optional persistence-level idempotency key.
   *
   * When omitted during an update, an existing persisted idempotency key
   * must not be cleared.
   */
  save(
    aggregate: NotificationAggregate,
    idempotencyKey?: string,
  ): Promise<void>;

  /**
   * Persists a Notification aggregate only when the supplied idempotency key
   * has not already been used.
   *
   * This operation must be atomic with respect to the idempotency key:
   * concurrent calls using the same key must resolve to the same persisted
   * Notification aggregate.
   *
   * If the key already exists, the existing complete aggregate is returned.
   * If this call creates the Notification, the newly persisted aggregate is
   * returned.
   *
   * The Notification root and all NotificationDelivery children must be
   * persisted as one aggregate persistence operation.
   *
   * The implementation must participate in the ambient transaction context
   * and must not independently create a transaction when an ambient Unit of
   * Work is active.
   *
   * @param aggregate Complete Notification aggregate to persist if absent.
   * @param idempotencyKey Required non-empty persistence-level idempotency key.
   */
  createIfAbsent(
    aggregate: NotificationAggregate,
    idempotencyKey: string,
  ): Promise<NotificationAggregate>;

  /**
   * Physically removes a Notification aggregate from persistence.
   *
   * Persisted delivery children are removed through the persistence
   * relationship and configured cascade behavior.
   *
   * This operation is not a domain cancellation.
   */
  delete(aggregate: NotificationAggregate): Promise<void>;

  // ===========================================================================
  // Aggregate Queries — Public Identity
  // ===========================================================================

  /**
   * Finds a complete Notification aggregate by public identity.
   *
   * Includes the Notification root and all delivery children.
   */
  findByPublicId(
    publicId: NotificationPublicId,
  ): Promise<NotificationAggregate | null>;

  /**
   * Finds a complete Notification aggregate by internal identity.
   *
   * Includes the Notification root and all delivery children.
   */
  findById(id: UniqueEntityId): Promise<NotificationAggregate | null>;

  // ===========================================================================
  // Aggregate Queries — Recipient
  // ===========================================================================

  /**
   * Finds complete Notification aggregates belonging to a recipient.
   *
   * recipientPublicId is an opaque reference to Identity.publicId.
   * The repository does not load or validate Identity.
   */
  findByRecipientPublicId(
    recipientPublicId: NotificationMemberPublicId,
  ): Promise<NotificationAggregate[]>;

  /**
   * Finds complete Notification aggregates belonging to a recipient
   * and having the supplied Notification status.
   */
  findByRecipientPublicIdAndStatus(
    recipientPublicId: NotificationMemberPublicId,
    status: NotificationStatus,
  ): Promise<NotificationAggregate[]>;

  // ===========================================================================
  // Aggregate Queries — Status
  // ===========================================================================

  /**
   * Finds all Notification aggregates with the supplied status.
   */
  findByStatus(status: NotificationStatus): Promise<NotificationAggregate[]>;

  // ===========================================================================
  // Aggregate Retrieval
  // ===========================================================================

  /**
   * Finds all Notification aggregates.
   *
   * Every result includes its Notification root and all persisted
   * NotificationDelivery children.
   *
   * Rehydration must not emit domain events.
   */
  findAll(): Promise<NotificationAggregate[]>;

  // ===========================================================================
  // Aggregate Queries — Idempotency
  // ===========================================================================

  /**
   * Finds a complete Notification aggregate by its idempotency key.
   *
   * Includes the Notification root and all delivery children.
   *
   * The idempotency key is persistence/application metadata and is not
   * exposed as a domain value object.
   */
  findByIdempotencyKey(
    idempotencyKey: string,
  ): Promise<NotificationAggregate | null>;

  // ===========================================================================
  // Aggregate Queries — Source Event
  // ===========================================================================

  /**
   * Finds Notification aggregates produced from the supplied source event.
   *
   * These values are opaque persistence filters.
   * The repository does not load or interpret the source event.
   */
  findByEventTypeAndEventPublicId(
    eventType: string,
    eventPublicId: string,
  ): Promise<NotificationAggregate[]>;

  // ===========================================================================
  // Aggregate Queries — Referenced Resource
  // ===========================================================================

  /**
   * Finds Notification aggregates referencing the supplied resource.
   *
   * These values are opaque cross-domain references.
   * The repository does not load or validate the referenced resource.
   */
  findByReferenceTypeAndReferencePublicId(
    referenceType: string,
    referencePublicId: string,
  ): Promise<NotificationAggregate[]>;

  // ===========================================================================
  // Entity Queries — Public Identity
  // ===========================================================================

  /**
   * Finds only the Notification aggregate root entity by public identity.
   *
   * Does not construct a NotificationAggregate or load delivery children.
   */
  findEntityByPublicId(
    publicId: NotificationPublicId,
  ): Promise<NotificationEntity | null>;

  /**
   * Finds only the Notification aggregate root entity by internal identity.
   *
   * Does not construct a NotificationAggregate or load delivery children.
   */
  findEntityById(id: UniqueEntityId): Promise<NotificationEntity | null>;

  // ===========================================================================
  // Entity Queries — Recipient
  // ===========================================================================

  /**
   * Finds Notification root entities belonging to a recipient.
   *
   * recipientPublicId is an opaque Identity-domain reference.
   */
  findEntitiesByRecipientPublicId(
    recipientPublicId: NotificationMemberPublicId,
  ): Promise<NotificationEntity[]>;

  /**
   * Finds Notification root entities belonging to a recipient
   * and having the supplied Notification status.
   */
  findEntitiesByRecipientPublicIdAndStatus(
    recipientPublicId: NotificationMemberPublicId,
    status: NotificationStatus,
  ): Promise<NotificationEntity[]>;

  // ===========================================================================
  // Entity Queries — Status
  // ===========================================================================

  /**
   * Finds Notification root entities with the supplied status.
   */
  findEntitiesByStatus(
    status: NotificationStatus,
  ): Promise<NotificationEntity[]>;

  // ===========================================================================
  // Entity Retrieval
  // ===========================================================================

  /**
   * Finds all Notification root entities.
   *
   * Does not construct Notification aggregates or load delivery children.
   */
  findAllEntities(): Promise<NotificationEntity[]>;

  // ===========================================================================
  // Existence — Public Identity
  // ===========================================================================

  /**
   * Determines whether a Notification exists by public identity.
   *
   * Does not load the aggregate.
   */
  existsByPublicId(publicId: NotificationPublicId): Promise<boolean>;

  /**
   * Determines whether a Notification exists by internal identity.
   *
   * Does not load the aggregate.
   */
  existsById(id: UniqueEntityId): Promise<boolean>;

  // ===========================================================================
  // Existence — Recipient
  // ===========================================================================

  /**
   * Determines whether at least one Notification exists for the recipient.
   *
   * Does not load or validate Identity.
   */
  existsByRecipientPublicId(
    recipientPublicId: NotificationMemberPublicId,
  ): Promise<boolean>;

  /**
   * Determines whether at least one Notification exists for the recipient
   * with the supplied Notification status.
   *
   * Does not load or validate Identity.
   */
  existsByRecipientPublicIdAndStatus(
    recipientPublicId: NotificationMemberPublicId,
    status: NotificationStatus,
  ): Promise<boolean>;
}

export default NotificationRepository;
