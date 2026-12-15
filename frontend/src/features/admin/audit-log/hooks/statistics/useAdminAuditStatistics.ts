
/* -----------------------------------------------------------------------------
 *
 * sisiMove — useAdminAuditStatistics
 *
 * -----------------------------------------------------------------------------
 *
 * TanStack Query hook for retrieving filtered Audit Log statistics.
 *
 * Responsibilities:
 * - Retrieve statistics using supported audit-event filters.
 * - Exclude pagination from statistics requests.
 * - Cache each distinct filter combination independently.
 * - Expose loading, error and refetch states.
 *
 * -----------------------------------------------------------------------------
 */

'use client';

import {
  useQuery,
  type UseQueryResult,
} from '@tanstack/react-query';

import type {
  AdminAuditStatistics,
} from '../../models';

import {
  adminAuditLogApi,
  ADMIN_AUDIT_LOG_QUERY_KEYS,
} from '../../api';

import type {
  AdminAuditStatisticsFilter,
} from '../../api/admin-audit-statistics.api';


// =============================================================================
// Configuration
// =============================================================================

const ADMIN_AUDIT_STATISTICS_STALE_TIME = 60_000;


// =============================================================================
// Hook
// =============================================================================

/**
 * Retrieve filtered Audit Log statistics.
 *
 * @param filter - Optional non-pagination audit-event filters.
 */
export function useAdminAuditStatistics(
  filter: AdminAuditStatisticsFilter = {},
): UseQueryResult<AdminAuditStatistics, Error> {
  return useQuery<AdminAuditStatistics, Error>({
    queryKey: ADMIN_AUDIT_LOG_QUERY_KEYS.STATISTICS(filter),

    queryFn: () => adminAuditLogApi.getStatistics(filter),

    staleTime: ADMIN_AUDIT_STATISTICS_STALE_TIME,
  });
}


// =============================================================================
// Default Export
// =============================================================================

export default useAdminAuditStatistics;
