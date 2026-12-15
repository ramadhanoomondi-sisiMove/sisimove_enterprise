
/* -----------------------------------------------------------------------------

 * sisiMove — Admin Audit Log API

 * -----------------------------------------------------------------------------

 *
 * Public API exports for the Admin Audit Log feature.
 *
 * Responsibilities:
 * - Expose the feature API facade.
 * - Expose endpoint definitions.
 * - Expose query keys.
 * - Expose focused API operations and request types.
 *
 * -----------------------------------------------------------------------------
 */


// =============================================================================
// Endpoint Definitions
// =============================================================================

export {
  ADMIN_AUDIT_LOG_BASE_ENDPOINT,
  ADMIN_AUDIT_LOG_ENDPOINTS,
  ADMIN_AUDIT_LOG_EVENT_ENDPOINTS,
  ADMIN_AUDIT_LOG_STATISTICS_ENDPOINTS,
  ADMIN_AUDIT_LOG_EXPORT_ENDPOINTS,
} from './admin-audit-log.endpoints';


// =============================================================================
// Query Keys
// =============================================================================

export {
  ADMIN_AUDIT_LOG_QUERY_KEYS,
} from './admin-audit-log.query-keys';


// =============================================================================
// Audit Events API
// =============================================================================

export {
  getAdminAuditEvents,
  serializeAdminAuditEventFilter,
  ADMIN_AUDIT_EVENT_PAGINATION,
  adminAuditEventsApi,
} from './admin-audit-events.api';

export type {
  AdminAuditEventFilter,
} from './admin-audit-events.api';


// =============================================================================
// Audit Event Details API
// =============================================================================

export {
  getAdminAuditEventDetails,
  adminAuditEventDetailsApi,
} from './admin-audit-event-details.api';


// =============================================================================
// Audit Statistics API
// =============================================================================

export {
  getAdminAuditStatistics,
  adminAuditStatisticsApi,
} from './admin-audit-statistics.api';


// =============================================================================
// Audit Export API
// =============================================================================

export {
  exportAdminAuditEvents,
  ADMIN_AUDIT_EVENT_EXPORT,
  adminAuditExportApi,
} from './admin-audit-export.api';

export type {
  AdminAuditEventExportOptions,
} from './admin-audit-export.api';


// =============================================================================
// API Facade
// =============================================================================

export {
  AdminAuditLogApiFacade,
  adminAuditLogApi,
} from './admin-audit-log.api-facade';
