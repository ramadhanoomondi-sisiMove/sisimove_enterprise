// -----------------------------------------------------------------------------
// SisiMove — Prisma Audit Event Repository
// -----------------------------------------------------------------------------
//
// Read-only infrastructure implementation of AuditLogReadRepository.
//
// Persistence sources:
// 1. StoredEvent
// 2. PlatformOwnershipAuditEvent
//
// Responsibilities:
// - Retrieve filtered Audit Log events.
// - Retrieve an Audit Event by public identity.
// - Calculate Audit Log statistics.
// - Retrieve records for controlled export.
// - Combine results from the supported audit sources.
// - Preserve deterministic event ordering.
// - Participate in an ambient Prisma transaction.
//
// Transaction boundary:
// This repository does NOT create its own Prisma transaction.
// All Prisma access is resolved through PrismaTransactionContext.
//
// Audit protection:
// - No create operations.
// - No update operations.
// - No delete operations.
//
// -----------------------------------------------------------------------------

import { Injectable } from '@nestjs/common';

import {
  PrismaTransactionContext,
  type PrismaClientLike,
} from '../../../../../../infrastructure/database/prisma/prisma-transaction.context';

import type { Prisma, PlatformOwnershipAuditEventType } from '@prisma/client';

import type {
  AuditLogReadRepository,
  AuditEventPage,
  AuditLogStatistics,
  AuditEventExportResult,
} from '../../../../application/audit-log.tokens';

import { AuditEventEntity } from '../../../../domain/entities/audit-event.entity';

import type { AuditEventFilter } from '../../../../domain/value-objects/audit-event-filter.vo';

import type { AuditEventPublicId } from '../../../../domain/value-objects/audit-event-public-id.vo';

import { AuditEventInvariantException } from '../../../../domain/exceptions/audit-event-invariant.exception';

import { AuditEventPrismaMapper } from '../mappers';

// =============================================================================
// Constants
// =============================================================================

const PLATFORM_OWNERSHIP_EVENT_TYPES = [
  'OWNER_INITIALIZED',
  'OWNER_IDENTITY_UPDATED',
  'OWNERSHIP_CHANGE_REQUESTED',
  'OWNERSHIP_CHANGE_APPROVED',
  'OWNERSHIP_CHANGE_REJECTED',
  'OWNERSHIP_CHANGE_CANCELLED',
  'OWNERSHIP_TRANSFER_COMPLETED',
  'OWNERSHIP_RECOVERY_INITIATED',
  'OWNERSHIP_RECOVERY_COMPLETED',
  'OWNERSHIP_PROTECTION_VIOLATION',
] as const satisfies readonly PlatformOwnershipAuditEventType[];

const PLATFORM_OWNERSHIP_AGGREGATE_TYPE = 'PLATFORM_OWNERSHIP';

// A model-independent date range accepted by both Prisma date fields.
// Avoids incorrectly binding DateTimeFilter to a non-existent model name.
type AuditDateRange = {
  gte?: Date;
  lte?: Date;
};

// =============================================================================
// Internal Types
// =============================================================================

interface AuditSourceSelection {
  readonly storedEvents: boolean;
  readonly ownershipEvents: boolean;
}

type StoredEventRecord = Prisma.StoredEventGetPayload<object>;

type OwnershipEventRecord =
  Prisma.PlatformOwnershipAuditEventGetPayload<object>;

interface TodayRange {
  readonly fromDate: Date;
  readonly toDate: Date;
}

// =============================================================================
// Repository
// =============================================================================

@Injectable()
export class PrismaAuditEventRepository implements AuditLogReadRepository {
  public constructor(
    private readonly transactionContext: PrismaTransactionContext,
  ) {}

  // ===========================================================================
  // Current Prisma Client
  // ===========================================================================

  /**
   * Returns the Prisma client appropriate for the current execution context.
   *
   * Inside PrismaUnitOfWork:
   *     Prisma.TransactionClient
   *
   * Outside PrismaUnitOfWork:
   *     PrismaService
   */
  private get prisma(): PrismaClientLike {
    return this.transactionContext.getClient();
  }

  // ===========================================================================
  // Source Selection
  // ===========================================================================

  /**
   * Determines which persistence sources can satisfy the supplied filters.
   *
   * A source is excluded when it does not contain the fields required
   * to satisfy a requested filter.
   */
  private selectSources(filter: AuditEventFilter): AuditSourceSelection {
    const category =
      filter.category === undefined ? undefined : String(filter.category);

    const source =
      filter.source === undefined ? undefined : String(filter.source);

    const storedEvents =
      (category === undefined || category === 'DOMAIN') &&
      (source === undefined || source === 'STORED_EVENT') &&
      filter.actorPublicId === undefined;

    const ownershipEventNameIsValid =
      filter.eventName === undefined ||
      this.isPlatformOwnershipEventType(filter.eventName);

    const ownershipEvents =
      (category === undefined || category === 'PLATFORM_OWNERSHIP') &&
      (source === undefined || source === 'PLATFORM_OWNERSHIP') &&
      filter.aggregateId === undefined &&
      (filter.aggregateType === undefined ||
        filter.aggregateType === PLATFORM_OWNERSHIP_AGGREGATE_TYPE) &&
      filter.correlationId === undefined &&
      filter.causationId === undefined &&
      ownershipEventNameIsValid;

    return {
      storedEvents,
      ownershipEvents,
    };
  }

  // ===========================================================================
  // Find Many
  // ===========================================================================

  /**
   * Retrieves a globally paginated collection of normalized Audit Events.
   *
   * Both sources are queried independently using the same ordering rules.
   * Their records are merged before the global page is selected.
   *
   * The total count is calculated independently of the current page.
   */
  public async findMany(filter: AuditEventFilter): Promise<AuditEventPage> {
    const sources = this.selectSources(filter);

    const storedWhere = this.buildStoredEventWhere(filter);

    const ownershipWhere = this.buildOwnershipEventWhere(filter);

    const windowSize = filter.skip + filter.take;

    const [storedCount, ownershipCount, storedRecords, ownershipRecords] =
      await Promise.all([
        sources.storedEvents
          ? this.prisma.storedEvent.count({
              where: storedWhere,
            })
          : Promise.resolve(0),

        sources.ownershipEvents
          ? this.prisma.platformOwnershipAuditEvent.count({
              where: ownershipWhere,
            })
          : Promise.resolve(0),

        sources.storedEvents
          ? this.prisma.storedEvent.findMany({
              where: storedWhere,
              orderBy: [{ eventTimestamp: 'desc' }, { id: 'desc' }],
              take: windowSize,
            })
          : Promise.resolve([] as StoredEventRecord[]),

        sources.ownershipEvents
          ? this.prisma.platformOwnershipAuditEvent.findMany({
              where: ownershipWhere,
              orderBy: [{ createdAt: 'desc' }, { id: 'desc' }],
              take: windowSize,
            })
          : Promise.resolve([] as OwnershipEventRecord[]),
      ]);

    const events = this.mergeEvents(
      storedRecords.map((record) =>
        AuditEventPrismaMapper.toStoredEventDomain(record),
      ),
      ownershipRecords.map((record) =>
        AuditEventPrismaMapper.toPlatformOwnershipDomain(record),
      ),
    );

    return {
      items: events.slice(filter.skip, filter.skip + filter.take),
      total: storedCount + ownershipCount,
      page: filter.page,
      pageSize: filter.pageSize,
    };
  }

  // ===========================================================================
  // Find By Public ID
  // ===========================================================================

  /**
   * Retrieves an Audit Event using its original source public identity.
   *
   * StoredEvent is searched by eventId.
   * PlatformOwnershipAuditEvent is searched by publicId.
   *
   * If both sources contain the same public identity, the lookup is
   * considered ambiguous and an invariant exception is raised.
   */
  public async findByPublicId(
    publicId: AuditEventPublicId,
  ): Promise<AuditEventEntity | null> {
    const [storedRecord, ownershipRecord] = await Promise.all([
      this.prisma.storedEvent.findUnique({
        where: {
          eventId: publicId.value,
        },
      }),

      this.prisma.platformOwnershipAuditEvent.findUnique({
        where: {
          publicId: publicId.value,
        },
      }),
    ]);

    if (storedRecord !== null && ownershipRecord !== null) {
      throw new AuditEventInvariantException(
        `Audit Event public identity "${publicId.value}" is ambiguous across persistence sources.`,
      );
    }

    if (storedRecord !== null) {
      return AuditEventPrismaMapper.toStoredEventDomain(storedRecord);
    }

    if (ownershipRecord !== null) {
      return AuditEventPrismaMapper.toPlatformOwnershipDomain(ownershipRecord);
    }

    return null;
  }

  // ===========================================================================
  // Statistics
  // ===========================================================================

  /**
   * Calculates statistics across the selected audit sources.
   *
   * Category classification:
   * - StoredEvent → DOMAIN
   * - PlatformOwnershipAuditEvent → PLATFORM_OWNERSHIP
   *
   * These classifications reflect the current source mapping policy.
   */
  public async getStatistics(
    filter: AuditEventFilter,
  ): Promise<AuditLogStatistics> {
    const sources = this.selectSources(filter);

    const storedWhere = this.buildStoredEventWhere(filter);

    const ownershipWhere = this.buildOwnershipEventWhere(filter);

    const todayRange = this.getTodayRange();

    // Each method returns its own correctly typed Prisma WhereInput.
    const storedTodayWhere = this.buildStoredEventTodayWhere(
      storedWhere,
      filter,
      todayRange,
    );

    const ownershipTodayWhere = this.buildOwnershipEventTodayWhere(
      ownershipWhere,
      filter,
      todayRange,
    );

    const [
      storedCount,
      ownershipCount,
      storedTodayCount,
      ownershipTodayCount,
      latestStored,
      latestOwnership,
    ] = await Promise.all([
      sources.storedEvents
        ? this.prisma.storedEvent.count({
            where: storedWhere,
          })
        : Promise.resolve(0),

      sources.ownershipEvents
        ? this.prisma.platformOwnershipAuditEvent.count({
            where: ownershipWhere,
          })
        : Promise.resolve(0),

      sources.storedEvents && storedTodayWhere !== null
        ? this.prisma.storedEvent.count({
            where: storedTodayWhere,
          })
        : Promise.resolve(0),

      sources.ownershipEvents && ownershipTodayWhere !== null
        ? this.prisma.platformOwnershipAuditEvent.count({
            where: ownershipTodayWhere,
          })
        : Promise.resolve(0),

      sources.storedEvents
        ? this.prisma.storedEvent.findFirst({
            where: storedWhere,
            orderBy: [{ eventTimestamp: 'desc' }, { id: 'desc' }],
            select: {
              eventTimestamp: true,
            },
          })
        : Promise.resolve(null),

      sources.ownershipEvents
        ? this.prisma.platformOwnershipAuditEvent.findFirst({
            where: ownershipWhere,
            orderBy: [{ createdAt: 'desc' }, { id: 'desc' }],
            select: {
              createdAt: true,
            },
          })
        : Promise.resolve(null),
    ]);

    const latestStoredAt = latestStored?.eventTimestamp;

    const latestOwnershipAt = latestOwnership?.createdAt;

    const latestEventAt = this.latestDate(latestStoredAt, latestOwnershipAt);

    return {
      totalEvents: storedCount + ownershipCount,

      eventsByCategory: {
        DOMAIN: storedCount,
        INTEGRATION: 0,
        SECURITY: 0,
        PLATFORM_OWNERSHIP: ownershipCount,
      },

      eventsBySource: {
        STORED_EVENT: storedCount,
        PLATFORM_OWNERSHIP: ownershipCount,
      },

      eventsToday: storedTodayCount + ownershipTodayCount,

      latestEventAt,
    };
  }

  // ===========================================================================
  // Export
  // ===========================================================================

  /**
   * Retrieves matching records for controlled export.
   *
   * The repository returns at most limit + 1 records.
   *
   * The extra record allows the application handler to detect an export
   * that exceeds the permitted limit without loading the entire result set.
   *
   * The total count is always calculated independently.
   */
  public async findForExport(
    filter: AuditEventFilter,
    limit: number,
  ): Promise<AuditEventExportResult> {
    if (!Number.isSafeInteger(limit) || limit < 1) {
      throw new AuditEventInvariantException(
        'Audit Event export limit must be a positive safe integer.',
      );
    }

    const sources = this.selectSources(filter);

    const storedWhere = this.buildStoredEventWhere(filter);

    const ownershipWhere = this.buildOwnershipEventWhere(filter);

    const fetchLimit = limit + 1;

    const [storedCount, ownershipCount, storedRecords, ownershipRecords] =
      await Promise.all([
        sources.storedEvents
          ? this.prisma.storedEvent.count({
              where: storedWhere,
            })
          : Promise.resolve(0),

        sources.ownershipEvents
          ? this.prisma.platformOwnershipAuditEvent.count({
              where: ownershipWhere,
            })
          : Promise.resolve(0),

        sources.storedEvents
          ? this.prisma.storedEvent.findMany({
              where: storedWhere,
              orderBy: [{ eventTimestamp: 'desc' }, { id: 'desc' }],
              take: fetchLimit,
            })
          : Promise.resolve([] as StoredEventRecord[]),

        sources.ownershipEvents
          ? this.prisma.platformOwnershipAuditEvent.findMany({
              where: ownershipWhere,
              orderBy: [{ createdAt: 'desc' }, { id: 'desc' }],
              take: fetchLimit,
            })
          : Promise.resolve([] as OwnershipEventRecord[]),
      ]);

    const events = this.mergeEvents(
      storedRecords.map((record) =>
        AuditEventPrismaMapper.toStoredEventDomain(record),
      ),
      ownershipRecords.map((record) =>
        AuditEventPrismaMapper.toPlatformOwnershipDomain(record),
      ),
    );

    return {
      events: events.slice(0, fetchLimit),
      total: storedCount + ownershipCount,
    };
  }

  // ===========================================================================
  // Stored Event Where
  // ===========================================================================

  /**
   * Builds a Prisma filter for StoredEvent.
   *
   * Only fields that actually exist on StoredEvent are queried.
   */
  private buildStoredEventWhere(
    filter: AuditEventFilter,
  ): Prisma.StoredEventWhereInput {
    const where: Prisma.StoredEventWhereInput = {};

    if (filter.eventName !== undefined) {
      where.eventName = {
        equals: filter.eventName,
      };
    }

    if (filter.aggregateId !== undefined) {
      where.aggregateId = {
        equals: filter.aggregateId,
      };
    }

    if (filter.aggregateType !== undefined) {
      where.aggregateType = {
        equals: filter.aggregateType,
      };
    }

    if (filter.correlationId !== undefined) {
      where.correlationId = {
        equals: filter.correlationId,
      };
    }

    if (filter.causationId !== undefined) {
      where.causationId = {
        equals: filter.causationId,
      };
    }

    const dateRange = this.buildDateRange(filter.fromDate, filter.toDate);

    if (dateRange !== undefined) {
      where.eventTimestamp = dateRange;
    }

    if (filter.searchTerm !== undefined) {
      where.OR = [
        {
          eventName: {
            contains: filter.searchTerm,
            mode: 'insensitive',
          },
        },
        {
          aggregateId: {
            contains: filter.searchTerm,
            mode: 'insensitive',
          },
        },
        {
          aggregateType: {
            contains: filter.searchTerm,
            mode: 'insensitive',
          },
        },
        {
          correlationId: {
            contains: filter.searchTerm,
            mode: 'insensitive',
          },
        },
        {
          causationId: {
            contains: filter.searchTerm,
            mode: 'insensitive',
          },
        },
        {
          producerPlatform: {
            contains: filter.searchTerm,
            mode: 'insensitive',
          },
        },
        {
          eventSchemaVersion: {
            contains: filter.searchTerm,
            mode: 'insensitive',
          },
        },
      ];
    }

    return where;
  }

  // ===========================================================================
  // Platform Ownership Where
  // ===========================================================================

  /**
   * Builds a Prisma filter for PlatformOwnershipAuditEvent.
   *
   * The Prisma enum is filtered using an exact value.
   * Arbitrary partial text matching is not applied to enum fields.
   */
  private buildOwnershipEventWhere(
    filter: AuditEventFilter,
  ): Prisma.PlatformOwnershipAuditEventWhereInput {
    const where: Prisma.PlatformOwnershipAuditEventWhereInput = {};

    if (filter.eventName !== undefined) {
      if (this.isPlatformOwnershipEventType(filter.eventName)) {
        where.type = filter.eventName as PlatformOwnershipAuditEventType;
      }
    }

    if (filter.actorPublicId !== undefined) {
      where.actorIdentityPublicId = {
        equals: filter.actorPublicId,
      };
    }

    const dateRange = this.buildDateRange(filter.fromDate, filter.toDate);

    if (dateRange !== undefined) {
      where.createdAt = dateRange;
    }

    if (filter.searchTerm !== undefined) {
      const searchTerm = filter.searchTerm;

      const searchConditions: Prisma.PlatformOwnershipAuditEventWhereInput[] = [
        {
          publicId: {
            contains: searchTerm,
            mode: 'insensitive',
          },
        },
        {
          actorIdentityPublicId: {
            contains: searchTerm,
            mode: 'insensitive',
          },
        },
        {
          previousOwnerIdentityPublicId: {
            contains: searchTerm,
            mode: 'insensitive',
          },
        },
        {
          newOwnerIdentityPublicId: {
            contains: searchTerm,
            mode: 'insensitive',
          },
        },
        {
          changeRequestPublicId: {
            contains: searchTerm,
            mode: 'insensitive',
          },
        },
        {
          reason: {
            contains: searchTerm,
            mode: 'insensitive',
          },
        },
      ];

      if (this.isPlatformOwnershipEventType(searchTerm)) {
        searchConditions.push({
          type: searchTerm as PlatformOwnershipAuditEventType,
        });
      }

      where.OR = searchConditions;
    }

    return where;
  }

  // ===========================================================================
  // Date Range
  // ===========================================================================

  /**
   * Builds a model-independent date range.
   *
   * The returned object is structurally compatible with both:
   * - StoredEvent.eventTimestamp
   * - PlatformOwnershipAuditEvent.createdAt
   *
   * Do not use Prisma.DateTimeFilter<'DateTime'> here.
   * Prisma expects the actual model name in its generated filter type.
   */
  private buildDateRange(
    fromDate: Date | undefined,
    toDate: Date | undefined,
  ): AuditDateRange | undefined {
    if (fromDate === undefined && toDate === undefined) {
      return undefined;
    }

    return {
      ...(fromDate !== undefined ? { gte: fromDate } : {}),
      ...(toDate !== undefined ? { lte: toDate } : {}),
    };
  }

  // ===========================================================================
  // Today Range
  // ===========================================================================

  /**
   * Uses UTC calendar-day boundaries for the events-today statistic.
   */
  private getTodayRange(): TodayRange {
    const now = new Date();

    const fromDate = new Date(
      Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate()),
    );

    const toDate = new Date(fromDate.getTime() + 24 * 60 * 60 * 1000 - 1);

    return {
      fromDate,
      toDate,
    };
  }

  /**
   * Intersects the requested date filters with today's UTC boundaries.
   *
   * Returns null when the requested date range does not overlap today.
   */
  private getTodayDateRange(
    filter: AuditEventFilter,
    today: TodayRange,
  ): { gte: Date; lte: Date } | null {
    const fromDate =
      filter.fromDate !== undefined &&
      filter.fromDate.getTime() > today.fromDate.getTime()
        ? filter.fromDate
        : today.fromDate;

    const toDate =
      filter.toDate !== undefined &&
      filter.toDate.getTime() < today.toDate.getTime()
        ? filter.toDate
        : today.toDate;

    if (fromDate.getTime() > toDate.getTime()) {
      return null;
    }

    return {
      gte: fromDate,
      lte: toDate,
    };
  }

  /**
   * Creates a StoredEvent-specific today filter.
   *
   * The explicit return type prevents a union of different Prisma
   * WhereInput models from reaching the StoredEvent query.
   */
  private buildStoredEventTodayWhere(
    where: Prisma.StoredEventWhereInput,
    filter: AuditEventFilter,
    today: TodayRange,
  ): Prisma.StoredEventWhereInput | null {
    const range = this.getTodayDateRange(filter, today);

    if (range === null) {
      return null;
    }

    return {
      ...where,
      eventTimestamp: range,
    };
  }

  /**
   * Creates a PlatformOwnershipAuditEvent-specific today filter.
   *
   * Kept separate from buildStoredEventTodayWhere because Prisma generates
   * distinct WhereInput types for the two database models.
   */
  private buildOwnershipEventTodayWhere(
    where: Prisma.PlatformOwnershipAuditEventWhereInput,
    filter: AuditEventFilter,
    today: TodayRange,
  ): Prisma.PlatformOwnershipAuditEventWhereInput | null {
    const range = this.getTodayDateRange(filter, today);

    if (range === null) {
      return null;
    }

    return {
      ...where,
      createdAt: range,
    };
  }

  // ===========================================================================
  // Event Merge
  // ===========================================================================

  /**
   * Combines source events using deterministic descending timestamp order.
   *
   * Public ID is used as a secondary ordering key when timestamps match.
   */
  private mergeEvents(
    storedEvents: AuditEventEntity[],
    ownershipEvents: AuditEventEntity[],
  ): AuditEventEntity[] {
    return [...storedEvents, ...ownershipEvents].sort((left, right) => {
      const timestampDifference =
        right.occurredAt.value.getTime() - left.occurredAt.value.getTime();

      if (timestampDifference !== 0) {
        return timestampDifference;
      }

      return right.publicId.value.localeCompare(left.publicId.value);
    });
  }

  // ===========================================================================
  // Latest Date
  // ===========================================================================

  private latestDate(
    first: Date | undefined,
    second: Date | undefined,
  ): Date | undefined {
    if (first === undefined && second === undefined) {
      return undefined;
    }

    if (first === undefined) {
      return second === undefined ? undefined : new Date(second.getTime());
    }

    if (second === undefined) {
      return new Date(first.getTime());
    }

    return new Date(Math.max(first.getTime(), second.getTime()));
  }

  // ===========================================================================
  // Platform Ownership Event Type Validation
  // ===========================================================================

  private isPlatformOwnershipEventType(value: string): boolean {
    return (PLATFORM_OWNERSHIP_EVENT_TYPES as readonly string[]).includes(
      value,
    );
  }
}

// =============================================================================
// Default Export
// =============================================================================

export default PrismaAuditEventRepository;
