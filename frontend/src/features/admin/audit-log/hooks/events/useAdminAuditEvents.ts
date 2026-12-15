
/* -----------------------------------------------------------------------------
 *
 * sisiMove — useAdminAuditEvents
 *
 * -----------------------------------------------------------------------------
 *
 * TanStack Query hook for retrieving paginated Admin Audit Events.
 *
 * Responsibilities:
 * - Execute the audit-event collection query.
 * - Apply the supplied event filters.
 * - Cache results using centralized query keys.
 * - Expose query loading, error, and refetch states.
 *
 * Non-responsibilities:
 * - HTTP implementation.
 * - Authentication/session management.
 * - Response mapping.
 * - Filter form state management.
 *
 * -----------------------------------------------------------------------------
 */

'use client';

import {
  useMemo,
} from 'react';

import {
  useQuery,
  type UseQueryResult,
} from '@tanstack/react-query';

import type {
  AdminAuditEventPage,
} from '../../models';

import {
  adminAuditLogApi,
  ADMIN_AUDIT_LOG_QUERY_KEYS,
} from '../../api';

import type {
  AdminAuditEventFilter,
} from '../../api';


// =============================================================================
// Configuration
// =============================================================================

const ADMIN_AUDIT_EVENTS_STALE_TIME = 15_000;


// =============================================================================
// Filter Normalization
// =============================================================================

/**
 * Normalize event filters before querying.
 *
 * - Removes undefined and null values.
 * - Trims string values.
 * - Removes empty strings.
 * - Preserves pagination values.
 */
function normalizeEventFilter(
  filter: AdminAuditEventFilter,
): AdminAuditEventFilter {
  const normalized: Partial<AdminAuditEventFilter> = {};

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
// Hook
// =============================================================================

/**
 * Retrieve paginated audit events.
 *
 * @param filter - Optional audit-event filters and pagination.
 */
export function useAdminAuditEvents(
  filter: AdminAuditEventFilter = {},
): UseQueryResult<AdminAuditEventPage, Error> {
  const normalizedFilter = useMemo(
    () => normalizeEventFilter(filter),
    [filter],
  );

  return useQuery<AdminAuditEventPage, Error>({
    queryKey:
      ADMIN_AUDIT_LOG_QUERY_KEYS.EVENT_LIST(normalizedFilter),

    queryFn: () =>
      adminAuditLogApi.getEvents(normalizedFilter),

    staleTime: ADMIN_AUDIT_EVENTS_STALE_TIME,
  });
}


// =============================================================================
// Default Export
// =============================================================================

export default useAdminAuditEvents;
