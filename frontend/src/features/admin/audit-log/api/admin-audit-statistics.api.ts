/* -----------------------------------------------------------------------------
 * sisiMove — Admin Audit Statistics API
 * -----------------------------------------------------------------------------
 *
 * Authenticated API adapter for retrieving audit-log statistics.
 *
 * Backend endpoint:
 *   GET /admin/audit-log/statistics
 *
 * Responsibilities:
 * - Retrieve audit-log statistics.
 * - Serialize supported statistics filters.
 * - Map backend statistics into the frontend statistics model.
 *
 * Security:
 * - Uses AuthenticatedApiClient.
 * - Does not access authSessionStorage directly.
 * - Read-only operation.
 *
 * -----------------------------------------------------------------------------
 */

import {
  authenticatedApiClient,
} from '@/features/authentication/http/authenticated-api-client';

import type {
  AdminAuditStatistics,
} from '../models';

import {
  AdminAuditStatisticsMapper,
} from '../mappers';

import {
  ADMIN_AUDIT_LOG_ENDPOINTS,
} from './admin-audit-log.endpoints';

import type {
  AdminAuditEventFilter,
} from './admin-audit-events.api';


// =============================================================================
// Types
// =============================================================================

/**
 * Statistics filters supported by the backend.
 *
 * Pagination is intentionally excluded because the statistics
 * endpoint does not expose pagination controls.
 */
export type AdminAuditStatisticsFilter = Omit<
  AdminAuditEventFilter,
  'page' | 'pageSize'
>;


// =============================================================================
// Query Serialization
// =============================================================================

/**
 * Append a non-empty string filter to URL search parameters.
 */
function appendStringParameter(
  params: URLSearchParams,
  key: string,
  value: string | undefined,
): void {
  if (value === undefined) {
    return;
  }

  const normalizedValue = value.trim();

  if (normalizedValue.length === 0) {
    return;
  }

  params.append(key, normalizedValue);
}

/**
 * Serialize statistics filters into URL query parameters.
 */
function serializeAdminAuditStatisticsFilter(
  filter: AdminAuditStatisticsFilter,
): string {
  const params = new URLSearchParams();

  appendStringParameter(params, 'category', filter.category);
  appendStringParameter(params, 'source', filter.source);
  appendStringParameter(params, 'actorPublicId', filter.actorPublicId);
  appendStringParameter(params, 'eventName', filter.eventName);
  appendStringParameter(params, 'aggregateId', filter.aggregateId);
  appendStringParameter(params, 'aggregateType', filter.aggregateType);
  appendStringParameter(params, 'correlationId', filter.correlationId);
  appendStringParameter(params, 'causationId', filter.causationId);
  appendStringParameter(params, 'fromDate', filter.fromDate);
  appendStringParameter(params, 'toDate', filter.toDate);
  appendStringParameter(params, 'searchTerm', filter.searchTerm);

  return params.toString();
}


// =============================================================================
// API Operations
// =============================================================================

/**
 * Retrieve audit-log statistics.
 */
export async function getAdminAuditStatistics(
  filter: AdminAuditStatisticsFilter = {},
): Promise<AdminAuditStatistics> {
  const query = serializeAdminAuditStatisticsFilter(filter);

  const endpoint = query.length > 0
    ? `${ADMIN_AUDIT_LOG_ENDPOINTS.STATISTICS.ALL}?${query}`
    : ADMIN_AUDIT_LOG_ENDPOINTS.STATISTICS.ALL;

  const response = await authenticatedApiClient.get<unknown>(
    endpoint,
  );

  return AdminAuditStatisticsMapper.fromResponse(response);
}


// =============================================================================
// API Registry
// =============================================================================

export const adminAuditStatisticsApi = {
  get: getAdminAuditStatistics,
} as const;


// =============================================================================
// Default Export
// =============================================================================

export default adminAuditStatisticsApi;