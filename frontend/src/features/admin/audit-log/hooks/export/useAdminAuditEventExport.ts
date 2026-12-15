
/* -----------------------------------------------------------------------------
 *
 * sisiMove — useAdminAuditEventExport
 *
 * -----------------------------------------------------------------------------
 *
 * TanStack Query mutation hook for requesting audit-event exports.
 *
 * Responsibilities:
 * - Trigger an audit-event export.
 * - Accept export filters and record limits.
 * - Expose mutation loading, error, and result states.
 * - Prevent export operations from being coupled to page components.
 *
 * Non-responsibilities:
 * - Generating CSV files in the browser.
 * - Direct file-system access.
 * - Authentication/session management.
 * - Audit-event modification.
 *
 * Backend contract:
 * - Export format is currently selected by the backend controller.
 * - The current backend implementation uses CSV.
 * - The API adapter returns a mapped export response.
 *
 * -----------------------------------------------------------------------------
 */

'use client';

import {
  useMutation,
  type UseMutationResult,
} from '@tanstack/react-query';

import type {
  AdminAuditEventExport,
} from '../../models';

import {
  adminAuditLogApi,
  ADMIN_AUDIT_LOG_QUERY_KEYS,
} from '../../api';

import type {
  AdminAuditEventExportOptions,
} from '../../api';


// =============================================================================
// Configuration
// =============================================================================

const ADMIN_AUDIT_EVENT_EXPORT_MUTATION_KEY =
  ADMIN_AUDIT_LOG_QUERY_KEYS.EXPORT();


// =============================================================================
// Hook
// =============================================================================

/**
 * Request an audit-event export.
 *
 * The mutation does not invalidate event queries because exporting is a
 * read-only operation and does not change audit-log data.
 *
 * Consumers can use mutateAsync when they need to process the completed
 * export response directly.
 */
export function useAdminAuditEventExport():
UseMutationResult<
  AdminAuditEventExport,
  Error,
  AdminAuditEventExportOptions
> {
  return useMutation<
    AdminAuditEventExport,
    Error,
    AdminAuditEventExportOptions
  >({
    mutationKey: ADMIN_AUDIT_EVENT_EXPORT_MUTATION_KEY,

    mutationFn: (options) =>
      adminAuditLogApi.exportEvents(options),
  });
}


// =============================================================================
// Default Export
// =============================================================================

export default useAdminAuditEventExport;
