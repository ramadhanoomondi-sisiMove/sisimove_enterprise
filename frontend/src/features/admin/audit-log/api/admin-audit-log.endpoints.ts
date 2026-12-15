
/* -----------------------------------------------------------------------------

 * sisiMove — Admin Audit Log API Endpoints

 * -----------------------------------------------------------------------------

 *
 * Centralized endpoint definitions for protected Admin Audit Log resources.
 *
 * Backend controller:
 *   @Controller('admin/audit-log')
 *
 * Global API prefix:
 *   /api/v1
 *
 * Security:
 *   - Protected administrative endpoints.
 *   - Requires audit-log:read permission.
 *   - Read-only audit-log access.
 *
 * -----------------------------------------------------------------------------
 */


// =============================================================================
// Base Endpoint
// =============================================================================

export const ADMIN_AUDIT_LOG_BASE_ENDPOINT =
  '/admin/audit-log';


// =============================================================================
// Identifier Utilities
// =============================================================================

const encodePublicId = (publicId: string): string =>
  encodeURIComponent(publicId);


// =============================================================================
// Audit Event Collection Endpoints
// =============================================================================

export const ADMIN_AUDIT_LOG_EVENT_ENDPOINTS = {
  /**
   * GET /admin/audit-log/events
   *
   * Retrieves paginated audit events.
   */
  ALL: `${ADMIN_AUDIT_LOG_BASE_ENDPOINT}/events`,

  /**
   * GET /admin/audit-log/events/:auditEventPublicId
   *
   * Retrieves an individual audit event.
   */
  BY_PUBLIC_ID: (auditEventPublicId: string) =>
    `${ADMIN_AUDIT_LOG_BASE_ENDPOINT}/events/${encodePublicId(auditEventPublicId)}`,
} as const;


// =============================================================================
// Audit Statistics Endpoints
// =============================================================================

export const ADMIN_AUDIT_LOG_STATISTICS_ENDPOINTS = {
  /**
   * GET /admin/audit-log/statistics
   *
   * Retrieves audit-log statistics.
   */
  ALL: `${ADMIN_AUDIT_LOG_BASE_ENDPOINT}/statistics`,
} as const;


// =============================================================================
// Audit Event Export Endpoints
// =============================================================================

export const ADMIN_AUDIT_LOG_EXPORT_ENDPOINTS = {
  /**
   * GET /admin/audit-log/export
   *
   * Exports matching audit events.
   *
   * Current backend implementation:
   * - CSV export.
   * - Supports a maximum record limit.
   */
  EXPORT: `${ADMIN_AUDIT_LOG_BASE_ENDPOINT}/export`,
} as const;


// =============================================================================
// Combined Endpoint Registry
// =============================================================================

export const ADMIN_AUDIT_LOG_ENDPOINTS = {
  BASE: ADMIN_AUDIT_LOG_BASE_ENDPOINT,

  EVENTS: ADMIN_AUDIT_LOG_EVENT_ENDPOINTS,

  STATISTICS: ADMIN_AUDIT_LOG_STATISTICS_ENDPOINTS,

  EXPORT: ADMIN_AUDIT_LOG_EXPORT_ENDPOINTS,
} as const;
