
/* -----------------------------------------------------------------------------

 * sisiMove — Admin Audit Export API

 * -----------------------------------------------------------------------------

 *
 * Authenticated API adapter for exporting audit events.
 *
 * Backend endpoint:
 *   GET /admin/audit-log/export
 *
 * Current backend contract:
 * - CSV export is selected by the backend controller.
 * - Export accepts a record limit.
 * - Export accepts supported audit-event filters.
 *
 * Responsibilities:
 * - Validate export configuration.
 * - Serialize supported audit-event filters.
 * - Request the audit-event export.
 * - Map the backend export response.
 *
 * Security:
 * - Uses AuthenticatedApiClient.
 * - Does not access authSessionStorage directly.
 * - Does not modify or delete audit records.
 *
 * -----------------------------------------------------------------------------
 */

import {
  authenticatedApiClient,
} from '@/features/authentication/http/authenticated-api-client';

import type {
  AdminAuditEventExport,
} from '../models';

import {
  AdminAuditEventExportMapper,
} from '../mappers';

import {
  serializeAdminAuditEventFilter,
  type AdminAuditEventFilter,
} from './admin-audit-events.api';

import {
  ADMIN_AUDIT_LOG_ENDPOINTS,
} from './admin-audit-log.endpoints';


// =============================================================================
// Types
// =============================================================================

/**
 * Audit-event export request options.
 *
 * Format is intentionally excluded because the current backend controller
 * selects CSV internally.
 */
export interface AdminAuditEventExportOptions {
  readonly filter?: AdminAuditEventFilter;

  readonly limit?: number;
}


// =============================================================================
// Export Configuration
// =============================================================================

export const ADMIN_AUDIT_EVENT_EXPORT = {
  DEFAULT_LIMIT: 10_000,
  MAX_LIMIT: 10_000,
  MIN_LIMIT: 1,
} as const;


// =============================================================================
// Validation
// =============================================================================

/**
 * Validate and normalize the export record limit.
 */
function normalizeExportLimit(
  limit: number | undefined,
): number {
  const requestedLimit =
    limit ?? ADMIN_AUDIT_EVENT_EXPORT.DEFAULT_LIMIT;

  if (
    !Number.isSafeInteger(requestedLimit) ||
    requestedLimit < ADMIN_AUDIT_EVENT_EXPORT.MIN_LIMIT
  ) {
    throw new Error(
      'The audit export limit must be a positive safe integer.',
    );
  }

  if (requestedLimit > ADMIN_AUDIT_EVENT_EXPORT.MAX_LIMIT) {
    throw new Error(
      `The audit export limit cannot exceed ${ADMIN_AUDIT_EVENT_EXPORT.MAX_LIMIT}.`,
    );
  }

  return requestedLimit;
}


// =============================================================================
// API Operations
// =============================================================================

/**
 * Export matching audit events.
 *
 * The current backend implementation selects CSV internally.
 */
export async function exportAdminAuditEvents(
  options: AdminAuditEventExportOptions = {},
): Promise<AdminAuditEventExport> {
  const limit = normalizeExportLimit(options.limit);

  const filterQuery = serializeAdminAuditEventFilter({
    ...options.filter,

    // Export uses a record limit rather than list pagination.
    page: undefined,
    pageSize: undefined,
  });

  const params = new URLSearchParams(filterQuery);

  // Remove pagination parameters if they were added by the serializer.
  params.delete('page');
  params.delete('pageSize');

  params.set('limit', String(limit));

  const path =
    `${ADMIN_AUDIT_LOG_ENDPOINTS.EXPORT.EXPORT}?${params.toString()}`;

  const response = await authenticatedApiClient.get<unknown>(path);

  return AdminAuditEventExportMapper.fromResponse(response);
}


// =============================================================================
// API Registry
// =============================================================================

export const adminAuditExportApi = {
  export: exportAdminAuditEvents,
} as const;


// =============================================================================
// Default Export
// =============================================================================

export default adminAuditExportApi;
