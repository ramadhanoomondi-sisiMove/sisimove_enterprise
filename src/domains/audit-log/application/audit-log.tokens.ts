import type { AuditEventEntity } from '../domain/entities/audit-event.entity';
import type { AuditEventFilter } from '../domain/value-objects/audit-event-filter.vo';
import type { AuditEventPublicId } from '../domain/value-objects/audit-event-public-id.vo';

// -----------------------------------------------------------------------------
// Audit Log — Query Results
// -----------------------------------------------------------------------------

export interface AuditEventPage {
  items: AuditEventEntity[];
  total: number;
  page: number;
  pageSize: number;
}

export interface AuditLogStatistics {
  totalEvents: number;
  eventsByCategory: Record<string, number>;
  eventsBySource: Record<string, number>;
  eventsToday: number;
  latestEventAt: Date | undefined;
}

export interface AuditEventExportResult {
  events: AuditEventEntity[];
  total: number;
}

// -----------------------------------------------------------------------------
// Audit Log — Read Repository
// -----------------------------------------------------------------------------

/**
 * Read-only repository contract for Audit Log queries.
 *
 * Implementations combine the supported persisted audit sources.
 * Persistence and source-specific mapping belong to infrastructure.
 */
export interface AuditLogReadRepository {
  findMany(filter: AuditEventFilter): Promise<AuditEventPage>;

  findByPublicId(
    publicId: AuditEventPublicId,
  ): Promise<AuditEventEntity | null>;

  getStatistics(filter: AuditEventFilter): Promise<AuditLogStatistics>;

  findForExport(
    filter: AuditEventFilter,
    limit: number,
  ): Promise<AuditEventExportResult>;
}

// -----------------------------------------------------------------------------
// Dependency Injection Tokens
// -----------------------------------------------------------------------------

export const AUDIT_LOG_TOKENS = {
  // ===========================================================================
  // Repository
  // ===========================================================================

  REPOSITORY: Symbol('AuditLogReadRepository'),

  // ===========================================================================
  // Query Handlers
  // ===========================================================================

  QUERY_HANDLERS: {
    GET_AUDIT_EVENTS: Symbol('GetAuditEventsHandler'),

    GET_AUDIT_EVENT_DETAILS: Symbol('GetAuditEventDetailsHandler'),

    GET_AUDIT_STATISTICS: Symbol('GetAuditStatisticsHandler'),

    EXPORT_AUDIT_EVENTS: Symbol('ExportAuditEventsHandler'),
  },
} as const;
