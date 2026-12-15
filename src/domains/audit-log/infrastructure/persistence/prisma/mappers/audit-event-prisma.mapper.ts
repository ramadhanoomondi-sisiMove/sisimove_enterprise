// -----------------------------------------------------------------------------
// SisiMove — Audit Event Prisma Mapper
// -----------------------------------------------------------------------------
//
// Maps existing audit persistence records into the normalized Audit Event
// domain entity.
//
// Supported sources:
//
// 1. StoredEvent
// 2. PlatformOwnershipAuditEvent
//
// Responsibilities:
//
// - Map StoredEvent records into AuditEventEntity.
// - Map PlatformOwnershipAuditEvent records into AuditEventEntity.
// - Preserve internal persistence identities.
// - Preserve original source public identities.
// - Normalize event category and source.
// - Normalize actor and aggregate references where available.
// - Preserve event occurrence timestamps.
//
// This mapper does NOT:
//
// - Query the database.
// - Create audit records.
// - Update audit records.
// - Delete audit records.
// - Expose unrestricted JSON payloads.
// - Resolve Identity records.
//
// Audit persistence is read-only through this mapper.
//
// -----------------------------------------------------------------------------

// -----------------------------------------------------------------------------
// Prisma
// -----------------------------------------------------------------------------

import type {
  StoredEvent as PrismaStoredEvent,
  PlatformOwnershipAuditEvent as PrismaPlatformOwnershipAuditEvent,
} from '@prisma/client';

// -----------------------------------------------------------------------------
// Foundation
// -----------------------------------------------------------------------------

import { UniqueEntityId } from '../../../../../../foundation/kernel/domain/unique-entity-id';

// -----------------------------------------------------------------------------
// Entity
// -----------------------------------------------------------------------------

import { AuditEventEntity } from '../../../../domain/entities/audit-event.entity';

// -----------------------------------------------------------------------------
// Value Objects
// -----------------------------------------------------------------------------

import { AuditEventPublicId } from '../../../../domain/value-objects/audit-event-public-id.vo';

import { AuditEventCategory } from '../../../../domain/value-objects/audit-event-category.vo';

import { AuditEventSource } from '../../../../domain/value-objects/audit-event-source.vo';

import { AuditEventActorPublicId } from '../../../../domain/value-objects/audit-event-actor-public-id.vo';

import { AuditEventName } from '../../../../domain/value-objects/audit-event-name.vo';

import { AuditEventAggregateId } from '../../../../domain/value-objects/audit-event-aggregate-id.vo';

import { AuditEventAggregateType } from '../../../../domain/value-objects/audit-event-aggregate-type.vo';

import { AuditEventCorrelationId } from '../../../../domain/value-objects/audit-event-correlation-id.vo';

import { AuditEventCausationId } from '../../../../domain/value-objects/audit-event-causation-id.vo';

import { AuditEventTimestamp } from '../../../../domain/value-objects/audit-event-timestamp.vo';

// =============================================================================
// Mapper
// =============================================================================

export class AuditEventPrismaMapper {
  // ===========================================================================
  // Stored Event → Domain
  // ===========================================================================

  /**
   * Maps a Prisma StoredEvent into AuditEventEntity.
   *
   * Identity mapping:
   *
   * record.id
   *     ↓
   * UniqueEntityId
   *
   * record.eventId
   *     ↓
   * AuditEventPublicId
   *
   * StoredEvent is classified as a DOMAIN event because it is the
   * platform's persisted domain-event source.
   */
  public static toStoredEventDomain(
    record: PrismaStoredEvent,
  ): AuditEventEntity {
    const publicId = new AuditEventPublicId(record.eventId);

    return AuditEventEntity.rehydrate(
      {
        // ---------------------------------------------------------------------
        // Classification
        // ---------------------------------------------------------------------

        category: AuditEventCategory.create('DOMAIN'),

        source: AuditEventSource.create('STORED_EVENT'),

        // ---------------------------------------------------------------------
        // Actor
        // ---------------------------------------------------------------------

        // StoredEvent does not expose a dedicated actor column.
        // Do not infer actor identity from an unrestricted JSON payload.
        actorPublicId: undefined,

        // ---------------------------------------------------------------------
        // Event
        // ---------------------------------------------------------------------

        eventName: AuditEventName.create(record.eventName),

        // ---------------------------------------------------------------------
        // Aggregate
        // ---------------------------------------------------------------------

        aggregateId: AuditEventAggregateId.create(record.aggregateId),

        aggregateType: AuditEventAggregateType.create(record.aggregateType),

        // ---------------------------------------------------------------------
        // Correlation
        // ---------------------------------------------------------------------

        correlationId:
          record.correlationId === null
            ? undefined
            : AuditEventCorrelationId.create(record.correlationId),

        // ---------------------------------------------------------------------
        // Causation
        // ---------------------------------------------------------------------

        causationId:
          record.causationId === null
            ? undefined
            : AuditEventCausationId.create(record.causationId),

        // ---------------------------------------------------------------------
        // Timestamp
        // ---------------------------------------------------------------------

        occurredAt: AuditEventTimestamp.create(record.eventTimestamp),
      },

      // -----------------------------------------------------------------------
      // Internal Persistence Identity
      // -----------------------------------------------------------------------

      new UniqueEntityId(record.id),

      // -----------------------------------------------------------------------
      // Original Public Identity
      // -----------------------------------------------------------------------

      publicId,
    );
  }

  // ===========================================================================
  // Platform Ownership Audit Event → Domain
  // ===========================================================================

  /**
   * Maps a Prisma PlatformOwnershipAuditEvent into AuditEventEntity.
   *
   * Identity mapping:
   *
   * record.id
   *     ↓
   * UniqueEntityId
   *
   * record.publicId
   *     ↓
   * AuditEventPublicId
   *
   * The ownership audit model does not contain aggregate, correlation
   * or causation columns. Those values are deliberately left undefined.
   */
  public static toPlatformOwnershipDomain(
    record: PrismaPlatformOwnershipAuditEvent,
  ): AuditEventEntity {
    const publicId = new AuditEventPublicId(record.publicId);

    return AuditEventEntity.rehydrate(
      {
        // ---------------------------------------------------------------------
        // Classification
        // ---------------------------------------------------------------------

        category: AuditEventCategory.create('PLATFORM_OWNERSHIP'),

        source: AuditEventSource.create('PLATFORM_OWNERSHIP'),

        // ---------------------------------------------------------------------
        // Actor
        // ---------------------------------------------------------------------

        actorPublicId:
          record.actorIdentityPublicId === null
            ? undefined
            : new AuditEventActorPublicId(record.actorIdentityPublicId),

        // ---------------------------------------------------------------------
        // Event
        // ---------------------------------------------------------------------

        eventName: AuditEventName.create(record.type),

        // ---------------------------------------------------------------------
        // Aggregate
        // ---------------------------------------------------------------------

        aggregateId: undefined,

        aggregateType: undefined,

        // ---------------------------------------------------------------------
        // Correlation
        // ---------------------------------------------------------------------

        correlationId: undefined,

        // ---------------------------------------------------------------------
        // Causation
        // ---------------------------------------------------------------------

        causationId: undefined,

        // ---------------------------------------------------------------------
        // Timestamp
        // ---------------------------------------------------------------------

        occurredAt: AuditEventTimestamp.create(record.createdAt),
      },

      // -----------------------------------------------------------------------
      // Internal Persistence Identity
      // -----------------------------------------------------------------------

      new UniqueEntityId(record.id),

      // -----------------------------------------------------------------------
      // Original Public Identity
      // -----------------------------------------------------------------------

      publicId,
    );
  }
}

// =============================================================================
// Default Export
// =============================================================================

export default AuditEventPrismaMapper;
