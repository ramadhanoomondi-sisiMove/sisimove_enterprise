// -----------------------------------------------------------------------------
// Notification — Prisma Repository
// -----------------------------------------------------------------------------
//
// Prisma implementation of the NotificationRepository.
//
// Aggregate:
//
// NotificationAggregate
// ├── NotificationEntity
// └── NotificationDeliveryEntity[]
//
// Persistence:
//
// Notification
// └── NotificationDelivery[]
//
// Responsibilities:
//
// - persist Notification aggregates;
// - retrieve Notification aggregates;
// - retrieve Notification entities;
// - query Notifications by public identity;
// - query Notifications by internal identity;
// - query Notifications by recipient;
// - query Notifications by recipient and status;
// - query Notifications by status;
// - query Notifications by source event;
// - query Notifications by reference;
// - query Notifications by idempotency key;
// - determine Notification existence;
// - persist Notification deliveries as aggregate children;
// - preserve aggregate identity;
// - preserve delivery ownership;
// - preserve delivery identity;
// - execute aggregate persistence transactionally.
//
// This repository does NOT:
//
// - implement business rules;
// - create domain entities;
// - create Notification deliveries;
// - manage NotificationPreference;
// - resolve Identity references;
// - access external delivery providers;
// - send email;
// - send SMS;
// - send push notifications;
// - interpret provider behavior.
//
// -----------------------------------------------------------------------------
//
// Aggregate boundary:
//
// NotificationAggregate
// ├── NotificationEntity
// └── NotificationDeliveryEntity[]
//
// NotificationDeliveryEntity is NOT independently persisted through a
// separate repository. Its lifecycle is owned by NotificationAggregate.
//
// -----------------------------------------------------------------------------
//
// Persistence strategy:
//
// save()
// ├── map aggregate and persistence metadata
// ├── compare-and-swap Notification root revision
// ├── remove stale NotificationDelivery records
// └── upsert current NotificationDelivery records
//
// createIfAbsent()
// ├── atomically claim the idempotency key
// ├── return existing aggregate when key already exists
// ├── persist children when a new root is created
// └── return original aggregate to preserve pending domain events
//
// All aggregate persistence occurs inside the caller's ambient transaction.
//
// -----------------------------------------------------------------------------

// -----------------------------------------------------------------------------
// NestJS
// -----------------------------------------------------------------------------

import { Injectable } from '@nestjs/common';

// -----------------------------------------------------------------------------
// Prisma
// -----------------------------------------------------------------------------

import type {
  Notification as PrismaNotification,
  Prisma,
} from '@prisma/client';

// -----------------------------------------------------------------------------
// Infrastructure
// -----------------------------------------------------------------------------

import {
  PrismaTransactionContext,
  type PrismaClientLike,
} from '../../../../../../infrastructure/database/prisma/prisma-transaction.context';

// -----------------------------------------------------------------------------
// Repository Contract
// -----------------------------------------------------------------------------

import type { NotificationRepository } from '../../../../domain/repositories/notification.repository';

// -----------------------------------------------------------------------------
// Aggregate
// -----------------------------------------------------------------------------

import type { NotificationAggregate } from '../../../../domain/aggregates/notification.aggregate';

// -----------------------------------------------------------------------------
// Entities
// -----------------------------------------------------------------------------

import type { NotificationEntity } from '../../../../domain/entities/notification.entity';

// -----------------------------------------------------------------------------
// Mapper
// -----------------------------------------------------------------------------

import { NotificationPrismaMapper } from '../mappers/notification-prisma.mapper';

// -----------------------------------------------------------------------------
// Value Objects
// -----------------------------------------------------------------------------

import type { NotificationPublicId } from '../../../../domain/value-objects/notification-public-id.vo';

import type { NotificationMemberPublicId } from '../../../../domain/value-objects/notification-member-public-id.vo';

import type { NotificationStatus } from '../../../../domain/value-objects/notification-status.vo';

// -----------------------------------------------------------------------------
// Foundation
// -----------------------------------------------------------------------------

import { UniqueEntityId } from '../../../../../../foundation/kernel/domain/unique-entity-id';

// =============================================================================
// Prisma Aggregate Record
// =============================================================================

type NotificationAggregateRecord = Prisma.NotificationGetPayload<{
  include: {
    deliveries: true;
  };
}>;

// =============================================================================
// Persistence Delivery
// =============================================================================

// Infrastructure-only persistence representation.
//
// This type is intentionally derived from the mapper rather than duplicated
// manually in the repository.

type NotificationPersistenceDelivery = ReturnType<
  typeof NotificationPrismaMapper.deliveryToPersistence
>;

// =============================================================================
// Concurrency Exception
// =============================================================================

/**
 * Raised when an aggregate snapshot is older than the persisted revision.
 * The caller should reload the aggregate before retrying its command.
 */
export class NotificationConcurrencyConflictError extends Error {
  public constructor(notificationId: string) {
    super(
      `Notification aggregate ${notificationId} was modified by another operation. Reload it before retrying.`,
    );

    this.name = 'NotificationConcurrencyConflictError';
  }
}

// =============================================================================
// Repository
// =============================================================================

@Injectable()
export class PrismaNotificationRepository implements NotificationRepository {
  // ===========================================================================
  // Constructor
  // ===========================================================================

  public constructor(
    private readonly transactionContext: PrismaTransactionContext,
  ) {}

  /**
   * Resolves the Prisma client for the current execution context.
   *
   * Inside a Unit of Work this is the transaction-scoped client.
   * Outside a Unit of Work it falls back to the root PrismaService.
   *
   * This repository participates in transactions; it does not own them.
   */
  private get prisma(): PrismaClientLike {
    return this.transactionContext.getClient();
  }

  // ===========================================================================
  // Save
  // ===========================================================================

  /**
   * Persists the complete Notification aggregate.
   *
   * The aggregate is the authoritative source for its delivery collection.
   *
   * The optional idempotency key is persistence metadata. It is deliberately
   * not added to the Notification domain entity.
   *
   * Root and child persistence use the same ambient Prisma client.
   * When invoked inside a Unit of Work, both participate in its transaction.
   * This repository does not create a transaction of its own.
   */
  public async save(
    aggregate: NotificationAggregate,
    idempotencyKey?: string,
  ): Promise<void> {
    this.ensureAggregate(
      aggregate,
      'Notification aggregate is required for persistence.',
    );

    if (
      idempotencyKey !== undefined &&
      (typeof idempotencyKey !== 'string' || idempotencyKey.trim().length === 0)
    ) {
      throw new Error(
        'Notification idempotency key must be a non-empty string.',
      );
    }

    const persistence = NotificationPrismaMapper.toPersistence(
      aggregate,
      idempotencyKey !== undefined ? { idempotencyKey } : {},
    );

    const prisma = this.prisma;
    const notification = persistence.notification;

    // -------------------------------------------------------------------------
    // Compare-and-swap aggregate root.
    // -------------------------------------------------------------------------
    //
    // The persisted root revision must match the revision from which this
    // aggregate was rehydrated. The revision is advanced before child writes,
    // so concurrent delivery collection changes cannot overwrite one another.
    //
    // The aggregate snapshot remains immutable and must be reloaded before its
    // next save after a successful update.
    //
    // -------------------------------------------------------------------------

    const {
      id,
      version,
      idempotencyKey: persistedIdempotencyKey,
      ...rootFields
    } = notification;

    const updated = await prisma.notification.updateMany({
      where: {
        id,
        version,
      },

      data: {
        ...rootFields,

        ...(idempotencyKey !== undefined
          ? { idempotencyKey: persistedIdempotencyKey }
          : {}),

        version: {
          increment: 1,
        },
      },
    });

    if (updated.count === 0) {
      // Only a fresh aggregate snapshot (revision 1) may create a root.
      if (version !== 1) {
        throw new NotificationConcurrencyConflictError(id);
      }

      try {
        await prisma.notification.create({
          data: notification,
        });
      } catch (error: unknown) {
        // A concurrent creator may have inserted this identity after the
        // conditional update returned zero. Never overwrite that aggregate.
        if (this.isUniqueConstraintViolation(error)) {
          throw new NotificationConcurrencyConflictError(id);
        }

        throw error;
      }
    }

    // -------------------------------------------------------------------------
    // Persist aggregate children after securing the root revision.
    // -------------------------------------------------------------------------
    //
    // Root and child writes must share the caller's ambient UnitOfWork
    // transaction. This repository deliberately does not create its own.
    //
    // -------------------------------------------------------------------------

    await this.persistDeliveries(
      prisma,
      persistence.deliveries,
      notification.id,
    );
  }

  // ===========================================================================
  // Create If Absent — Idempotency
  // ===========================================================================

  /**
   * Atomically creates a Notification aggregate for an idempotency key.
   *
   * The database unique constraint on Notification.idempotencyKey is used
   * as the concurrency boundary. Prisma's unique-key upsert ensures that
   * concurrent requests using the same key resolve to one Notification root.
   *
   * When the key already exists, the existing aggregate is returned without
   * changing its lifecycle state or delivery children.
   *
   * When this call creates the root, its delivery children are persisted
   * through the same ambient Prisma client.
   *
   * IMPORTANT:
   *
   * When a new Notification is created, this method returns the original
   * supplied aggregate rather than rehydrating it from Prisma.
   *
   * The original aggregate may contain pending domain events recorded by
   * the application command handler. Those events are transient aggregate
   * state and are not reconstructed by ordinary persistence rehydration.
   *
   * Returning the original aggregate allows the application command handler
   * to pull and publish its pending domain events through the EventPublisher.
   *
   * This method does not create or own a transaction. Callers that require
   * atomic root-and-child persistence must invoke it inside the ambient
   * Unit of Work, consistent with the repository transaction contract.
   */
  public async createIfAbsent(
    aggregate: NotificationAggregate,
    idempotencyKey: string,
  ): Promise<NotificationAggregate> {
    this.ensureAggregate(
      aggregate,
      'Notification aggregate is required for idempotent creation.',
    );

    this.ensureString(idempotencyKey, 'Notification idempotency key');

    const normalizedIdempotencyKey = idempotencyKey.trim();

    const persistence = NotificationPrismaMapper.toPersistence(aggregate, {
      idempotencyKey: normalizedIdempotencyKey,
    });

    const prisma = this.prisma;

    // -------------------------------------------------------------------------
    // Atomically claim the unique idempotency key.
    // -------------------------------------------------------------------------

    const record = await prisma.notification.upsert({
      where: {
        idempotencyKey: normalizedIdempotencyKey,
      },

      create: persistence.notification,

      // An existing record is deliberately left unchanged. In particular,
      // its aggregate identity, lifecycle state and timestamps are preserved.
      update: {},

      include: {
        deliveries: true,
      },
    });

    // -------------------------------------------------------------------------
    // Existing idempotency key.
    // -------------------------------------------------------------------------
    //
    // The database returned an aggregate that was created by an earlier
    // execution. It must be rehydrated from persistence.
    //
    // The incoming aggregate's pending domain events must NOT be published
    // because this request did not create a new Notification.
    //
    // -------------------------------------------------------------------------

    if (record.id !== persistence.notification.id) {
      return this.toAggregate(record);
    }

    // -------------------------------------------------------------------------
    // Newly created root: persist its aggregate children.
    // -------------------------------------------------------------------------
    //
    // The supplied aggregate is already the authoritative in-memory
    // aggregate and contains its pending domain events.
    //
    // Persistence must not replace it with a rehydrated aggregate because
    // domain events are transient aggregate state and are not persisted
    // as part of the Notification entity.
    //
    // Returning the original aggregate preserves:
    //
    // - aggregate identity;
    // - aggregate lifecycle state;
    // - delivery children;
    // - pending domain events.
    //
    // The application command handler can subsequently pull and publish
    // those events through the transactional EventPublisher.
    //
    // -------------------------------------------------------------------------

    await this.persistDeliveries(
      prisma,
      persistence.deliveries,
      persistence.notification.id,
    );

    return aggregate;
  }

  // ===========================================================================
  // Delete
  // ===========================================================================

  /**
   * Deletes the Notification aggregate.
   *
   * NotificationDelivery children are removed through the Prisma cascade
   * relation defined on NotificationDelivery.notification.
   */
  public async delete(aggregate: NotificationAggregate): Promise<void> {
    this.ensureAggregate(
      aggregate,
      'Notification aggregate is required for deletion.',
    );

    const deleted = await this.prisma.notification.deleteMany({
      where: {
        id: aggregate.id.toString(),
        version: aggregate.version,
      },
    });

    if (deleted.count === 0) {
      throw new NotificationConcurrencyConflictError(aggregate.id.toString());
    }
  }

  // ===========================================================================
  // Aggregate Queries — Idempotency
  // ===========================================================================

  /**
   * Finds a complete Notification aggregate by its idempotency key.
   *
   * The aggregate includes its Notification root and all delivery children.
   */
  public async findByIdempotencyKey(
    idempotencyKey: string,
  ): Promise<NotificationAggregate | null> {
    this.ensureString(idempotencyKey, 'Notification idempotency key');

    const record = await this.prisma.notification.findUnique({
      where: {
        idempotencyKey,
      },

      include: {
        deliveries: true,
      },
    });

    return record === null ? null : this.toAggregate(record);
  }

  // ===========================================================================
  // Aggregate Queries
  // ===========================================================================

  /**
   * Finds a complete Notification aggregate by public identity.
   */
  public async findByPublicId(
    publicId: NotificationPublicId,
  ): Promise<NotificationAggregate | null> {
    this.ensurePublicId(publicId, 'Notification public identity is required.');

    const record = await this.findAggregateRecordByPublicId(publicId.value);

    return record === null ? null : this.toAggregate(record);
  }

  /**
   * Finds a complete Notification aggregate by internal identity.
   */
  public async findById(
    id: UniqueEntityId,
  ): Promise<NotificationAggregate | null> {
    this.ensureId(id, 'Notification internal identity is required.');

    const record = await this.findAggregateRecordById(id.toString());

    return record === null ? null : this.toAggregate(record);
  }

  /**
   * Finds complete Notification aggregates belonging to a recipient.
   */
  public async findByRecipientPublicId(
    recipientPublicId: NotificationMemberPublicId,
  ): Promise<NotificationAggregate[]> {
    this.ensureValueObject(
      recipientPublicId,
      'Notification recipient public identity is required.',
    );

    const records = await this.findAggregateRecordsByRecipientPublicId(
      recipientPublicId.value,
    );

    return records.map((record) => this.toAggregate(record));
  }

  /**
   * Finds complete Notification aggregates belonging to a recipient and
   * having the supplied status.
   */
  public async findByRecipientPublicIdAndStatus(
    recipientPublicId: NotificationMemberPublicId,
    status: NotificationStatus,
  ): Promise<NotificationAggregate[]> {
    this.ensureValueObject(
      recipientPublicId,
      'Notification recipient public identity is required.',
    );

    this.ensureValueObject(status, 'Notification status is required.');

    const records = await this.findAggregateRecordsByRecipientPublicIdAndStatus(
      recipientPublicId.value,
      status.value,
    );

    return records.map((record) => this.toAggregate(record));
  }

  /**
   * Finds complete Notification aggregates by status.
   */
  public async findByStatus(
    status: NotificationStatus,
  ): Promise<NotificationAggregate[]> {
    this.ensureValueObject(status, 'Notification status is required.');

    const records = await this.findAggregateRecordsByStatus(status.value);

    return records.map((record) => this.toAggregate(record));
  }

  /**
   * Finds all complete Notification aggregates.
   */
  public async findAll(): Promise<NotificationAggregate[]> {
    const records = await this.findAllAggregateRecords();

    return records.map((record) => this.toAggregate(record));
  }

  // ===========================================================================
  // Entity Queries
  // ===========================================================================

  /**
   * Finds only the Notification root entity by public identity.
   *
   * Deliveries are intentionally not loaded.
   */
  public async findEntityByPublicId(
    publicId: NotificationPublicId,
  ): Promise<NotificationEntity | null> {
    this.ensurePublicId(publicId, 'Notification public identity is required.');

    const record = await this.prisma.notification.findUnique({
      where: {
        publicId: publicId.value,
      },
    });

    return record === null
      ? null
      : NotificationPrismaMapper.toNotificationDomain(record);
  }

  /**
   * Finds only the Notification root entity by internal identity.
   *
   * Deliveries are intentionally not loaded.
   */
  public async findEntityById(
    id: UniqueEntityId,
  ): Promise<NotificationEntity | null> {
    this.ensureId(id, 'Notification internal identity is required.');

    const record = await this.prisma.notification.findUnique({
      where: {
        id: id.toString(),
      },
    });

    return record === null
      ? null
      : NotificationPrismaMapper.toNotificationDomain(record);
  }

  /**
   * Finds Notification root entities belonging to a recipient.
   *
   * Deliveries are intentionally not loaded.
   */
  public async findEntitiesByRecipientPublicId(
    recipientPublicId: NotificationMemberPublicId,
  ): Promise<NotificationEntity[]> {
    this.ensureValueObject(
      recipientPublicId,
      'Notification recipient public identity is required.',
    );

    const records = await this.prisma.notification.findMany({
      where: {
        recipientPublicId: recipientPublicId.value,
      },

      orderBy: {
        createdAt: 'desc',
      },
    });

    return records.map((record) =>
      NotificationPrismaMapper.toNotificationDomain(record),
    );
  }

  /**
   * Finds Notification root entities belonging to a recipient and status.
   *
   * Deliveries are intentionally not loaded.
   */
  public async findEntitiesByRecipientPublicIdAndStatus(
    recipientPublicId: NotificationMemberPublicId,
    status: NotificationStatus,
  ): Promise<NotificationEntity[]> {
    this.ensureValueObject(
      recipientPublicId,
      'Notification recipient public identity is required.',
    );

    this.ensureValueObject(status, 'Notification status is required.');

    const records = await this.prisma.notification.findMany({
      where: {
        recipientPublicId: recipientPublicId.value,
        status: status.value,
      },

      orderBy: {
        createdAt: 'desc',
      },
    });

    return records.map((record) =>
      NotificationPrismaMapper.toNotificationDomain(record),
    );
  }

  /**
   * Finds Notification root entities by status.
   *
   * Deliveries are intentionally not loaded.
   */
  public async findEntitiesByStatus(
    status: NotificationStatus,
  ): Promise<NotificationEntity[]> {
    this.ensureValueObject(status, 'Notification status is required.');

    const records = await this.prisma.notification.findMany({
      where: {
        status: status.value,
      },

      orderBy: {
        createdAt: 'desc',
      },
    });

    return records.map((record) =>
      NotificationPrismaMapper.toNotificationDomain(record),
    );
  }

  /**
   * Finds all Notification root entities.
   *
   * Deliveries are intentionally not loaded.
   */
  public async findAllEntities(): Promise<NotificationEntity[]> {
    const records = await this.prisma.notification.findMany({
      orderBy: {
        createdAt: 'desc',
      },
    });

    return records.map((record) =>
      NotificationPrismaMapper.toNotificationDomain(record),
    );
  }

  // ===========================================================================
  // Existence
  // ===========================================================================

  /**
   * Determines whether a Notification exists by public identity.
   */
  public async existsByPublicId(
    publicId: NotificationPublicId,
  ): Promise<boolean> {
    this.ensurePublicId(publicId, 'Notification public identity is required.');

    const record = await this.prisma.notification.findUnique({
      where: {
        publicId: publicId.value,
      },

      select: {
        id: true,
      },
    });

    return record !== null;
  }

  /**
   * Determines whether a Notification exists by internal identity.
   */
  public async existsById(id: UniqueEntityId): Promise<boolean> {
    this.ensureId(id, 'Notification internal identity is required.');

    const record = await this.prisma.notification.findUnique({
      where: {
        id: id.toString(),
      },

      select: {
        id: true,
      },
    });

    return record !== null;
  }

  /**
   * Determines whether at least one Notification exists for a recipient.
   */
  public async existsByRecipientPublicId(
    recipientPublicId: NotificationMemberPublicId,
  ): Promise<boolean> {
    this.ensureValueObject(
      recipientPublicId,
      'Notification recipient public identity is required.',
    );

    const record = await this.prisma.notification.findFirst({
      where: {
        recipientPublicId: recipientPublicId.value,
      },

      select: {
        id: true,
      },
    });

    return record !== null;
  }

  /**
   * Determines whether at least one Notification exists for a recipient and
   * status.
   */
  public async existsByRecipientPublicIdAndStatus(
    recipientPublicId: NotificationMemberPublicId,
    status: NotificationStatus,
  ): Promise<boolean> {
    this.ensureValueObject(
      recipientPublicId,
      'Notification recipient public identity is required.',
    );

    this.ensureValueObject(status, 'Notification status is required.');

    const record = await this.prisma.notification.findFirst({
      where: {
        recipientPublicId: recipientPublicId.value,
        status: status.value,
      },

      select: {
        id: true,
      },
    });

    return record !== null;
  }

  // ===========================================================================
  // Event Queries
  // ===========================================================================

  /**
   * Finds complete Notification aggregates generated from a source event.
   *
   * Event identity is opaque metadata. The repository does not resolve or
   * interpret the originating domain object.
   */
  public async findByEventTypeAndEventPublicId(
    eventType: string,
    eventPublicId: string,
  ): Promise<NotificationAggregate[]> {
    this.ensureString(eventType, 'Notification event type');

    this.ensureString(eventPublicId, 'Notification event public identity');

    const records = await this.findAggregateRecordsByEvent(
      eventType,
      eventPublicId,
    );

    return records.map((record) => this.toAggregate(record));
  }

  // ===========================================================================
  // Reference Queries
  // ===========================================================================

  /**
   * Finds complete Notification aggregates associated with a domain
   * reference.
   *
   * Reference identity is opaque metadata. The repository does not resolve or
   * interpret the referenced domain object.
   */
  public async findByReferenceTypeAndReferencePublicId(
    referenceType: string,
    referencePublicId: string,
  ): Promise<NotificationAggregate[]> {
    this.ensureString(referenceType, 'Notification reference type');

    this.ensureString(
      referencePublicId,
      'Notification reference public identity',
    );

    const records = await this.findAggregateRecordsByReference(
      referenceType,
      referencePublicId,
    );

    return records.map((record) => this.toAggregate(record));
  }

  // ===========================================================================
  // Aggregate Record Retrieval
  // ===========================================================================

  /**
   * Finds a complete Notification persistence record by public identity.
   */
  private async findAggregateRecordByPublicId(
    publicId: string,
  ): Promise<NotificationAggregateRecord | null> {
    return this.prisma.notification.findUnique({
      where: {
        publicId,
      },

      include: {
        deliveries: true,
      },
    });
  }

  /**
   * Finds a complete Notification persistence record by internal identity.
   */
  private async findAggregateRecordById(
    id: string,
  ): Promise<NotificationAggregateRecord | null> {
    return this.prisma.notification.findUnique({
      where: {
        id,
      },

      include: {
        deliveries: true,
      },
    });
  }

  /**
   * Finds complete Notification persistence records by recipient.
   */
  private async findAggregateRecordsByRecipientPublicId(
    recipientPublicId: string,
  ): Promise<NotificationAggregateRecord[]> {
    return this.prisma.notification.findMany({
      where: {
        recipientPublicId,
      },

      include: {
        deliveries: true,
      },

      orderBy: {
        createdAt: 'desc',
      },
    });
  }

  /**
   * Finds complete Notification persistence records by recipient and status.
   */
  private async findAggregateRecordsByRecipientPublicIdAndStatus(
    recipientPublicId: string,
    status: PrismaNotification['status'],
  ): Promise<NotificationAggregateRecord[]> {
    return this.prisma.notification.findMany({
      where: {
        recipientPublicId,
        status,
      },

      include: {
        deliveries: true,
      },

      orderBy: {
        createdAt: 'desc',
      },
    });
  }

  /**
   * Finds complete Notification persistence records by status.
   */
  private async findAggregateRecordsByStatus(
    status: PrismaNotification['status'],
  ): Promise<NotificationAggregateRecord[]> {
    return this.prisma.notification.findMany({
      where: {
        status,
      },

      include: {
        deliveries: true,
      },

      orderBy: {
        createdAt: 'desc',
      },
    });
  }

  /**
   * Finds all complete Notification persistence records.
   */
  private async findAllAggregateRecords(): Promise<
    NotificationAggregateRecord[]
  > {
    return this.prisma.notification.findMany({
      include: {
        deliveries: true,
      },

      orderBy: {
        createdAt: 'desc',
      },
    });
  }

  /**
   * Finds complete Notification persistence records by source event.
   */
  private async findAggregateRecordsByEvent(
    eventType: string,
    eventPublicId: string,
  ): Promise<NotificationAggregateRecord[]> {
    return this.prisma.notification.findMany({
      where: {
        eventType,
        eventPublicId,
      },

      include: {
        deliveries: true,
      },

      orderBy: {
        createdAt: 'desc',
      },
    });
  }

  /**
   * Finds complete Notification persistence records by domain reference.
   */
  private async findAggregateRecordsByReference(
    referenceType: string,
    referencePublicId: string,
  ): Promise<NotificationAggregateRecord[]> {
    return this.prisma.notification.findMany({
      where: {
        referenceType,
        referencePublicId,
      },

      include: {
        deliveries: true,
      },

      orderBy: {
        createdAt: 'desc',
      },
    });
  }

  // ===========================================================================
  // Delivery Persistence
  // ===========================================================================

  /**
   * Persists the NotificationDelivery children owned by the aggregate.
   *
   * The aggregate is authoritative for its delivery collection.
   *
   * Therefore:
   *
   * - deliveries removed from the aggregate are deleted;
   * - existing deliveries are updated;
   * - new deliveries are inserted.
   *
   * All operations execute within the same transaction as the aggregate root.
   */
  private async persistDeliveries(
    transaction: PrismaClientLike,
    deliveries: NotificationPersistenceDelivery[],
    notificationId: string,
  ): Promise<void> {
    const deliveryIds = deliveries.map((delivery) => delivery.id);

    // -------------------------------------------------------------------------
    // Remove stale children.
    // -------------------------------------------------------------------------

    if (deliveryIds.length === 0) {
      await transaction.notificationDelivery.deleteMany({
        where: {
          notificationId,
        },
      });
    } else {
      await transaction.notificationDelivery.deleteMany({
        where: {
          notificationId,

          id: {
            notIn: deliveryIds,
          },
        },
      });
    }

    // -------------------------------------------------------------------------
    // Persist current children.
    // -------------------------------------------------------------------------

    for (const delivery of deliveries) {
      await transaction.notificationDelivery.upsert({
        where: {
          id: delivery.id,
        },

        create: {
          id: delivery.id,
          publicId: delivery.publicId,

          notificationId: delivery.notificationId,

          channel: delivery.channel,
          status: delivery.status,

          providerReference: delivery.providerReference,

          sentAt: delivery.sentAt,
          deliveredAt: delivery.deliveredAt,

          failedAt: delivery.failedAt,
          cancelledAt: delivery.cancelledAt,

          failureReason: delivery.failureReason,

          createdAt: delivery.createdAt,
          updatedAt: delivery.updatedAt,
        },

        update: {
          publicId: delivery.publicId,

          notificationId: delivery.notificationId,

          channel: delivery.channel,
          status: delivery.status,

          providerReference: delivery.providerReference,

          sentAt: delivery.sentAt,
          deliveredAt: delivery.deliveredAt,

          failedAt: delivery.failedAt,
          cancelledAt: delivery.cancelledAt,

          failureReason: delivery.failureReason,

          createdAt: delivery.createdAt,
          updatedAt: delivery.updatedAt,
        },
      });
    }
  }

  // ===========================================================================
  // Mapping
  // ===========================================================================

  /**
   * Maps a complete Prisma persistence record into a Notification aggregate.
   */
  private toAggregate(
    record: NotificationAggregateRecord,
  ): NotificationAggregate {
    return NotificationPrismaMapper.toDomain(record);
  }

  // ===========================================================================
  // Validation
  // ===========================================================================

  /**
   * Validates an aggregate argument.
   */
  private ensureAggregate(value: NotificationAggregate, message: string): void {
    if (value === undefined || value === null || typeof value !== 'object') {
      throw new Error(message);
    }
  }

  /**
   * Identifies Prisma unique-constraint errors without coupling this repository
   * to a concrete Prisma error class at runtime.
   */
  private isUniqueConstraintViolation(error: unknown): boolean {
    if (typeof error !== 'object' || error === null || !('code' in error)) {
      return false;
    }

    return (error as { code?: unknown }).code === 'P2002';
  }

  /**
   * Validates an internal entity identity.
   *
   * UniqueEntityId is imported as a runtime value because this validation
   * intentionally uses instanceof.
   */
  private ensureId(value: UniqueEntityId, message: string): void {
    if (
      value === undefined ||
      value === null ||
      !(value instanceof UniqueEntityId)
    ) {
      throw new Error(message);
    }
  }

  /**
   * Validates a Notification public identity value object.
   */
  private ensurePublicId(value: NotificationPublicId, message: string): void {
    if (value === undefined || value === null || typeof value !== 'object') {
      throw new Error(message);
    }
  }

  /**
   * Validates a domain value object.
   */
  private ensureValueObject<T>(value: T, message: string): void {
    if (value === undefined || value === null || typeof value !== 'object') {
      throw new Error(message);
    }
  }

  /**
   * Validates a required string.
   */
  private ensureString(value: string, fieldName: string): void {
    if (typeof value !== 'string' || value.trim().length === 0) {
      throw new Error(`${fieldName} must be a non-empty string.`);
    }
  }
}

// =============================================================================
// Default Export
// =============================================================================

export default PrismaNotificationRepository;
