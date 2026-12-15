// -----------------------------------------------------------------------------
// SisiMove — Audit Event REST Response Mapper
// -----------------------------------------------------------------------------
//
// Maps normalized Audit Event domain entities into REST response models.
//
// Responsibilities:
// - Convert domain Value Objects into primitive values.
// - Convert timestamps into ISO 8601 strings.
// - Omit optional properties when their values are undefined.
// - Map paginated event collections.
// - Map Audit Log statistics.
// - Map controlled export results.
//
// This mapper does NOT:
// - Access Prisma.
// - Access repositories.
// - Execute application queries.
// - Authorize requests.
// - Mutate domain entities.
// - Expose raw StoredEvent payloads.
// - Expose unrestricted ownership metadata.
//
// -----------------------------------------------------------------------------

import type { AuditEventEntity } from '../../../domain/entities/audit-event.entity';

import type {
  AuditEventPage,
  AuditLogStatistics,
  AuditEventExportResult,
} from '../../../application/audit-log.tokens';

// =============================================================================
// Response Types
// =============================================================================

export interface AuditEventResponse {
  publicId: string;
  category: string;
  source: string;
  eventName: string;
  occurredAt: string;

  actorPublicId?: string;

  aggregateId?: string;
  aggregateType?: string;

  correlationId?: string;
  causationId?: string;
}

export interface AuditEventPageResponse {
  items: AuditEventResponse[];
  total: number;
  page: number;
  pageSize: number;
}

export interface AuditLogStatisticsResponse {
  totalEvents: number;

  eventsByCategory: {
    DOMAIN: number;
    INTEGRATION: number;
    SECURITY: number;
    PLATFORM_OWNERSHIP: number;
  };

  eventsBySource: {
    STORED_EVENT: number;
    PLATFORM_OWNERSHIP: number;
  };

  eventsToday: number;

  latestEventAt?: string;
}

export interface AuditEventExportResponse {
  events: AuditEventResponse[];
  total: number;
  exported: number;
  truncated: boolean;
}

// =============================================================================
// Mapper
// =============================================================================

export class AuditEventResponseMapper {
  // ===========================================================================
  // Entity -> Response
  // ===========================================================================

  /**
   * Maps one normalized Audit Event.
   *
   * Internal Entity IDs and domain Value Objects are never exposed.
   */
  public static toResponse(event: AuditEventEntity): AuditEventResponse {
    const response: AuditEventResponse = {
      publicId: event.publicId.value,

      category: event.category.value,

      source: event.source.value,

      eventName: event.eventName.value,

      occurredAt: event.occurredAt.value.toISOString(),
    };

    if (event.actorPublicId !== undefined) {
      response.actorPublicId = event.actorPublicId.value;
    }

    if (event.aggregateId !== undefined) {
      response.aggregateId = event.aggregateId.value;
    }

    if (event.aggregateType !== undefined) {
      response.aggregateType = event.aggregateType.value;
    }

    if (event.correlationId !== undefined) {
      response.correlationId = event.correlationId.value;
    }

    if (event.causationId !== undefined) {
      response.causationId = event.causationId.value;
    }

    return response;
  }

  // ===========================================================================
  // Collection -> Response
  // ===========================================================================

  public static fromEntities(
    events: readonly AuditEventEntity[],
  ): AuditEventResponse[] {
    return events.map((event) => this.toResponse(event));
  }

  // ===========================================================================
  // Page -> Response
  // ===========================================================================

  public static fromPage(page: AuditEventPage): AuditEventPageResponse {
    return {
      items: this.fromEntities(page.items),
      total: page.total,
      page: page.page,
      pageSize: page.pageSize,
    };
  }

  // ===========================================================================
  // Statistics -> Response
  // ===========================================================================

  public static fromStatistics(
    statistics: AuditLogStatistics,
  ): AuditLogStatisticsResponse {
    const response: AuditLogStatisticsResponse = {
      totalEvents: statistics.totalEvents,

      eventsByCategory: {
        DOMAIN: statistics.eventsByCategory.DOMAIN ?? 0,
        INTEGRATION: statistics.eventsByCategory.INTEGRATION ?? 0,
        SECURITY: statistics.eventsByCategory.SECURITY ?? 0,
        PLATFORM_OWNERSHIP: statistics.eventsByCategory.PLATFORM_OWNERSHIP ?? 0,
      },

      eventsBySource: {
        STORED_EVENT: statistics.eventsBySource.STORED_EVENT ?? 0,
        PLATFORM_OWNERSHIP: statistics.eventsBySource.PLATFORM_OWNERSHIP ?? 0,
      },

      eventsToday: statistics.eventsToday,
    };

    if (statistics.latestEventAt !== undefined) {
      response.latestEventAt = statistics.latestEventAt.toISOString();
    }

    return response;
  }

  // ===========================================================================
  // Export -> Response
  // ===========================================================================

  /**
   * Maps a controlled export result.
   *
   * The repository returns at most limit + 1 events.
   * The extra event is used to identify a truncated export.
   */
  public static fromExport(
    result: AuditEventExportResult,
    limit: number,
  ): AuditEventExportResponse {
    const truncated = result.events.length > limit;

    const events = result.events.slice(0, limit);

    return {
      events: this.fromEntities(events),
      total: result.total,
      exported: events.length,
      truncated,
    };
  }
}

// -----------------------------------------------------------------------------
// Default Export
// -----------------------------------------------------------------------------

export default AuditEventResponseMapper;
