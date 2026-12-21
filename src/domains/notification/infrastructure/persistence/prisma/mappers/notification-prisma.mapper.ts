// -----------------------------------------------------------------------------
// Notification — Prisma Mapper
// -----------------------------------------------------------------------------
//
// Prisma mapper for the Notification aggregate.
//
// Aggregate:
// NotificationAggregate
// ├── NotificationEntity
// └── NotificationDeliveryEntity[]
//
// Persistence:
// Notification
// └── NotificationDelivery[]
//
// Responsibilities:
// - map Prisma records to Notification domain entities;
// - rehydrate Notification aggregates and child deliveries;
// - map domain entities to Prisma persistence primitives;
// - preserve aggregate identity and child ownership;
// - preserve acknowledgement and delivery-retry state;
// - keep persistence-only idempotency and provider diagnostics outside
//   the domain model.
//
// This mapper contains no business rules and does not create deliveries,
// communicate with repositories, or access external providers.
//
// NotificationPreference belongs to its own aggregate and mapper.
//
// -----------------------------------------------------------------------------

import type {
  Notification as PrismaNotification,
  NotificationDelivery as PrismaNotificationDelivery,
  Prisma,
} from '@prisma/client';

import { UniqueEntityId } from '../../../../../../foundation/kernel/domain/unique-entity-id';

import { NotificationAggregate } from '../../../../domain/aggregates/notification.aggregate';

import { NotificationEntity } from '../../../../domain/entities/notification.entity';
import { NotificationDeliveryEntity } from '../../../../domain/entities/notification-delivery.entity';

import { NotificationMemberPublicId } from '../../../../domain/value-objects/notification-member-public-id.vo';
import { NotificationType } from '../../../../domain/value-objects/notification-type.vo';
import { NotificationPriority } from '../../../../domain/value-objects/notification-priority.vo';
import { NotificationStatus } from '../../../../domain/value-objects/notification-status.vo';
import { NotificationTitle } from '../../../../domain/value-objects/notification-title.vo';
import { NotificationBody } from '../../../../domain/value-objects/notification-body.vo';
import { NotificationPublicId } from '../../../../domain/value-objects/notification-public-id.vo';
import { NotificationReferenceType } from '../../../../domain/value-objects/notification-reference-type.vo';
import { NotificationReferencePublicId } from '../../../../domain/value-objects/notification-reference-public-id.vo';
import { NotificationEventType } from '../../../../domain/value-objects/notification-event-type.vo';
import { NotificationEventPublicId } from '../../../../domain/value-objects/notification-event-public-id.vo';
import { NotificationChannel } from '../../../../domain/value-objects/notification-channel.vo';
import { NotificationDeliveryStatus } from '../../../../domain/value-objects/notification-delivery-status.vo';
import { NotificationDeliveryPublicId } from '../../../../domain/value-objects/notification-delivery-public-id.vo';
import { NotificationProviderReference } from '../../../../domain/value-objects/notification-provider-reference.vo';

// =============================================================================
// Prisma Aggregate Record
// =============================================================================

export type PrismaNotificationAggregateRecord = Prisma.NotificationGetPayload<{
  include: {
    deliveries: true;
  };
}>;

// =============================================================================
// Persistence Types
// =============================================================================

/**
 * Domain-owned persistence fields.
 *
 * `providerResponse` is deliberately not included: it is raw provider
 * diagnostic data and is not part of NotificationDeliveryEntity.
 * The repository/infrastructure adapter should persist sanitized provider
 * diagnostics separately when needed.
 */
export interface NotificationPersistence {
  notification: {
    id: string;
    publicId: string;
    recipientPublicId: string;

    type: PrismaNotification['type'];
    priority: PrismaNotification['priority'];
    status: PrismaNotification['status'];

    title: string;
    body: string;

    idempotencyKey: string | null;

    referenceType: string | null;
    referencePublicId: string | null;

    eventType: string | null;
    eventPublicId: string | null;

    sentAt: Date | null;
    readAt: Date | null;
    failedAt: Date | null;
    cancelledAt: Date | null;

    failureReason: string | null;

    requiresAcknowledgement: boolean;
    acknowledgedAt: Date | null;
    acknowledgedByPublicId: string | null;

    createdAt: Date;
    updatedAt: Date;

    /**
     * Expected persistence revision of the aggregate snapshot.
     *
     * The repository uses this value for optimistic concurrency checks.
     */
    version: number;
  };

  deliveries: Array<{
    id: string;
    publicId: string;
    notificationId: string;

    channel: PrismaNotificationDelivery['channel'];
    status: PrismaNotificationDelivery['status'];

    provider: PrismaNotificationDelivery['provider'];
    providerReference: string | null;

    attempts: number;
    maxAttempts: number;
    nextAttemptAt: Date | null;
    lastAttemptAt: Date | null;
    failureCode: string | null;

    sentAt: Date | null;
    deliveredAt: Date | null;
    failedAt: Date | null;
    cancelledAt: Date | null;

    failureReason: string | null;

    createdAt: Date;
    updatedAt: Date;
  }>;
}

/**
 * Persistence-only metadata. Idempotency is deliberately not part of
 * NotificationEntity.
 */
export interface NotificationPersistenceMetadata {
  idempotencyKey?: string | null;
}

// =============================================================================
// Mapper
// =============================================================================

export class NotificationPrismaMapper {
  // ===========================================================================
  // Aggregate → Domain
  // ===========================================================================

  public static toDomain(
    record: PrismaNotificationAggregateRecord,
  ): NotificationAggregate {
    if (record === undefined || record === null) {
      throw new Error('Notification Prisma aggregate record is required.');
    }

    const notification = this.notificationToDomain(record);
    const deliveries = record.deliveries.map((delivery) =>
      this.deliveryToDomain(delivery),
    );

    return NotificationAggregate.rehydrate(
      notification,
      deliveries,
      record.version,
    );
  }

  // ===========================================================================
  // Notification → Domain
  // ===========================================================================

  public static notificationToDomain(
    record: PrismaNotification,
  ): NotificationEntity {
    if (record === undefined || record === null) {
      throw new Error('Notification Prisma record is required.');
    }

    return NotificationEntity.rehydrate(
      {
        recipientPublicId: NotificationMemberPublicId.create(
          record.recipientPublicId,
        ),

        type: NotificationType.create(record.type),
        priority: NotificationPriority.create(record.priority),
        status: NotificationStatus.create(record.status),
        title: NotificationTitle.create(record.title),
        body: NotificationBody.create(record.body),

        referenceType:
          record.referenceType !== null
            ? NotificationReferenceType.create(record.referenceType)
            : undefined,

        referencePublicId:
          record.referencePublicId !== null
            ? NotificationReferencePublicId.create(record.referencePublicId)
            : undefined,

        eventType:
          record.eventType !== null
            ? NotificationEventType.create(record.eventType)
            : undefined,

        eventPublicId:
          record.eventPublicId !== null
            ? NotificationEventPublicId.create(record.eventPublicId)
            : undefined,

        sentAt:
          record.sentAt !== null ? this.cloneDate(record.sentAt) : undefined,
        readAt:
          record.readAt !== null ? this.cloneDate(record.readAt) : undefined,
        failedAt:
          record.failedAt !== null
            ? this.cloneDate(record.failedAt)
            : undefined,
        cancelledAt:
          record.cancelledAt !== null
            ? this.cloneDate(record.cancelledAt)
            : undefined,

        failureReason:
          record.failureReason !== null ? record.failureReason : undefined,

        requiresAcknowledgement: record.requiresAcknowledgement,
        acknowledgedAt:
          record.acknowledgedAt !== null
            ? this.cloneDate(record.acknowledgedAt)
            : undefined,
        acknowledgedByPublicId:
          record.acknowledgedByPublicId !== null
            ? NotificationMemberPublicId.create(record.acknowledgedByPublicId)
            : undefined,

        createdAt: this.cloneDate(record.createdAt),
        updatedAt: this.cloneDate(record.updatedAt),
      },
      new UniqueEntityId(record.id),
      new NotificationPublicId(record.publicId),
    );
  }

  // ===========================================================================
  // Notification Delivery → Domain
  // ===========================================================================

  public static deliveryToDomain(
    record: PrismaNotificationDelivery,
  ): NotificationDeliveryEntity {
    if (record === undefined || record === null) {
      throw new Error('Notification Delivery Prisma record is required.');
    }

    return NotificationDeliveryEntity.rehydrate(
      {
        notificationId: new UniqueEntityId(record.notificationId),
        channel: NotificationChannel.create(record.channel),
        status: NotificationDeliveryStatus.create(record.status),

        provider: record.provider ?? undefined,

        providerReference:
          record.providerReference !== null
            ? NotificationProviderReference.create(record.providerReference)
            : undefined,

        attempts: record.attempts,
        maxAttempts: record.maxAttempts,
        nextAttemptAt:
          record.nextAttemptAt !== null
            ? this.cloneDate(record.nextAttemptAt)
            : undefined,
        lastAttemptAt:
          record.lastAttemptAt !== null
            ? this.cloneDate(record.lastAttemptAt)
            : undefined,
        failureCode:
          record.failureCode !== null ? record.failureCode : undefined,

        sentAt:
          record.sentAt !== null ? this.cloneDate(record.sentAt) : undefined,
        deliveredAt:
          record.deliveredAt !== null
            ? this.cloneDate(record.deliveredAt)
            : undefined,
        failedAt:
          record.failedAt !== null
            ? this.cloneDate(record.failedAt)
            : undefined,
        cancelledAt:
          record.cancelledAt !== null
            ? this.cloneDate(record.cancelledAt)
            : undefined,

        failureReason:
          record.failureReason !== null ? record.failureReason : undefined,

        createdAt: this.cloneDate(record.createdAt),
        updatedAt: this.cloneDate(record.updatedAt),
      },
      new UniqueEntityId(record.id),
      new NotificationDeliveryPublicId(record.publicId),
    );
  }

  // ===========================================================================
  // Notification → Persistence
  // ===========================================================================

  public static notificationToPersistence(
    entity: NotificationEntity,
  ): Omit<
    NotificationPersistence['notification'],
    'idempotencyKey' | 'version'
  > {
    if (entity === undefined || entity === null) {
      throw new Error('Notification entity is required.');
    }

    return {
      id: entity.id.toString(),
      publicId: entity.publicId.value,
      recipientPublicId: entity.recipientPublicId.value,

      type: entity.type.value,
      priority: entity.priority.value,
      status: entity.status.value,
      title: entity.title.value,
      body: entity.body.value,

      referenceType: entity.referenceType?.value ?? null,
      referencePublicId: entity.referencePublicId?.value ?? null,
      eventType: entity.eventType?.value ?? null,
      eventPublicId: entity.eventPublicId?.value ?? null,

      sentAt: entity.sentAt ?? null,
      readAt: entity.readAt ?? null,
      failedAt: entity.failedAt ?? null,
      cancelledAt: entity.cancelledAt ?? null,
      failureReason: entity.failureReason ?? null,

      requiresAcknowledgement: entity.requiresAcknowledgement,
      acknowledgedAt: entity.acknowledgedAt ?? null,
      acknowledgedByPublicId: entity.acknowledgedByPublicId?.value ?? null,

      createdAt: entity.createdAt,
      updatedAt: entity.updatedAt,
    };
  }

  // ===========================================================================
  // Notification Delivery → Persistence
  // ===========================================================================

  public static deliveryToPersistence(
    entity: NotificationDeliveryEntity,
  ): NotificationPersistence['deliveries'][number] {
    if (entity === undefined || entity === null) {
      throw new Error('Notification Delivery entity is required.');
    }

    return {
      id: entity.id.toString(),
      publicId: entity.publicId.value,
      notificationId: entity.notificationId.toString(),

      channel: entity.channel.value,
      status: entity.status.value,

      provider: entity.provider ?? null,
      providerReference: entity.providerReference?.value ?? null,

      attempts: entity.attempts,
      maxAttempts: entity.maxAttempts,
      nextAttemptAt: entity.nextAttemptAt ?? null,
      lastAttemptAt: entity.lastAttemptAt ?? null,
      failureCode: entity.failureCode ?? null,

      sentAt: entity.sentAt ?? null,
      deliveredAt: entity.deliveredAt ?? null,
      failedAt: entity.failedAt ?? null,
      cancelledAt: entity.cancelledAt ?? null,
      failureReason: entity.failureReason ?? null,

      createdAt: entity.createdAt,
      updatedAt: entity.updatedAt,
    };
  }

  // ===========================================================================
  // Aggregate → Persistence
  // ===========================================================================

  public static toPersistence(
    aggregate: NotificationAggregate,
    metadata: NotificationPersistenceMetadata = {},
  ): NotificationPersistence {
    if (aggregate === undefined || aggregate === null) {
      throw new Error('Notification aggregate is required.');
    }

    const idempotencyKey = metadata.idempotencyKey ?? null;

    if (
      idempotencyKey !== null &&
      (typeof idempotencyKey !== 'string' || idempotencyKey.trim().length === 0)
    ) {
      throw new Error(
        'Notification idempotency key must be a non-empty string or null.',
      );
    }

    return {
      notification: {
        ...this.notificationToPersistence(aggregate.notification),
        idempotencyKey,

        // This is the aggregate's expected database revision.
        // The repository advances the persisted revision only through its
        // conditional update; the aggregate snapshot itself remains unchanged.
        version: aggregate.version,
      },
      deliveries: aggregate.deliveries.map((delivery) =>
        this.deliveryToPersistence(delivery),
      ),
    };
  }

  // ===========================================================================
  // Explicit Mapping Aliases
  // ===========================================================================

  public static toNotificationDomain(
    record: PrismaNotification,
  ): NotificationEntity {
    return this.notificationToDomain(record);
  }

  public static toNotificationAggregate(
    record: PrismaNotificationAggregateRecord,
  ): NotificationAggregate {
    return this.toDomain(record);
  }

  public static toDeliveryDomain(
    record: PrismaNotificationDelivery,
  ): NotificationDeliveryEntity {
    return this.deliveryToDomain(record);
  }

  public static toDomainComponent(
    record: PrismaNotificationAggregateRecord,
  ): NotificationAggregate {
    return this.toDomain(record);
  }

  // ===========================================================================
  // Date Utilities
  // ===========================================================================

  private static cloneDate(value: Date): Date {
    return new Date(value.getTime());
  }
}

export default NotificationPrismaMapper;
