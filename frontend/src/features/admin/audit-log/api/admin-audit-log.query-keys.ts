
/* -----------------------------------------------------------------------------
 *
 * sisiMove — Admin Audit Log Query Keys
 *
 * -----------------------------------------------------------------------------
 *
 * Centralized query-key definitions for Admin Audit Log resources.
 *
 * Responsibilities:
 * - Provide stable query keys for audit-log queries.
 * - Include filters in event-list cache identity.
 * - Include statistics filters in statistics cache identity.
 * - Support targeted cache invalidation.
 * - Separate event details, statistics, and export resources.
 *
 * Non-responsibilities:
 * - HTTP execution.
 * - Authentication.
 * - Query caching configuration.
 *
 * -----------------------------------------------------------------------------
 */

import type {
  AdminAuditEventFilter,
} from './admin-audit-events.api';

import type {
  AdminAuditStatisticsFilter,
} from './admin-audit-statistics.api';


/**
 * Normalize string filters for consistent query-cache identity.
 *
 * Empty and whitespace-only strings are omitted.
 * Numeric pagination values are preserved.
 */
function normalizeFilter<T extends object>(
  filter: T,
): Partial<T> {
  const normalized: Partial<T> = {};

  for (const [key, value] of Object.entries(filter)) {
    if (value === undefined || value === null) {
      continue;
    }

    if (typeof value === 'string') {
      const trimmedValue = value.trim();

      if (trimmedValue.length === 0) {
        continue;
      }

      Object.assign(normalized, {
        [key]: trimmedValue,
      });

      continue;
    }

    Object.assign(normalized, {
      [key]: value,
    });
  }

  return normalized;
}


// =============================================================================
// Query Keys
// =============================================================================

export const ADMIN_AUDIT_LOG_QUERY_KEYS = {

  /**
   * Root key for all Admin Audit Log queries.
   */
  ALL: ['admin', 'audit-log'] as const,


  // ===========================================================================
  // Events
  // ===========================================================================

  EVENTS: () =>
    [
      ...ADMIN_AUDIT_LOG_QUERY_KEYS.ALL,
      'events',
    ] as const,

  /**
   * Paginated event-list query.
   */
  EVENT_LIST: (filter: AdminAuditEventFilter) =>
    [
      ...ADMIN_AUDIT_LOG_QUERY_KEYS.EVENTS(),
      normalizeFilter(filter),
    ] as const,


  // ===========================================================================
  // Event Details
  // ===========================================================================

  EVENT_DETAILS: () =>
    [
      ...ADMIN_AUDIT_LOG_QUERY_KEYS.ALL,
      'event-details',
    ] as const,

  EVENT_DETAIL: (auditEventPublicId: string) =>
    [
      ...ADMIN_AUDIT_LOG_QUERY_KEYS.EVENT_DETAILS(),
      auditEventPublicId,
    ] as const,


  // ===========================================================================
  // Statistics
  // ===========================================================================

  STATISTICS: (
    filter: AdminAuditStatisticsFilter = {},
  ) =>
    [
      ...ADMIN_AUDIT_LOG_QUERY_KEYS.ALL,
      'statistics',
      normalizeFilter(filter),
    ] as const,


  // ===========================================================================
  // Export
  // ===========================================================================

  EXPORT: () =>
    [
      ...ADMIN_AUDIT_LOG_QUERY_KEYS.ALL,
      'export',
    ] as const,

} as const;


// =============================================================================
// Default Export
// =============================================================================

export default ADMIN_AUDIT_LOG_QUERY_KEYS;
