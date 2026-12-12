
/* -----------------------------------------------------------------------------
 * sisiMove — Admin Support Cases By Status Hook
 * -----------------------------------------------------------------------------
 *
 * React Query hook for retrieving Support Cases filtered by status.
 *
 * Responsibilities:
 *
 * - Retrieve support cases matching a specified status.
 * - Use centralized Support Case query keys.
 * - Prevent execution when the status is unavailable.
 * - Expose React Query loading, fetching, error, and data states.
 *
 * Supported statuses:
 *
 * - OPEN
 * - IN_PROGRESS
 * - WAITING_FOR_MEMBER
 * - WAITING_FOR_INTERNAL_ACTION
 * - RESOLVED
 * - CLOSED
 * - CANCELLED
 *
 * -------------------------------------------------------------------------- */

'use client';

// =============================================================================
// Dependencies
// =============================================================================

import { useQuery } from '@tanstack/react-query';

// =============================================================================
// API
// =============================================================================

import {
  adminSupportApiFacade,
} from '../../api/admin-support.api-facade';

// =============================================================================
// Query Keys
// =============================================================================

import {
  adminSupportQueryKeys,
} from '../../api/admin-support.query-keys';

// =============================================================================
// Models
// =============================================================================

import type {
  AdminSupportCase,
} from '../../models';

// =============================================================================
// Enums
// =============================================================================

import type {
  AdminSupportCaseStatus,
} from '../../models/enums';

// =============================================================================
// Admin Support Cases By Status Hook
// =============================================================================

/**
 * Retrieves support cases matching a specified status.
 *
 * @param status - Support Case status filter.
 * @returns React Query result containing matching support cases.
 */
export function useAdminSupportCasesByStatus(
  status: AdminSupportCaseStatus,
) {
  // ---------------------------------------------------------------------------
  // Support Cases Query
  // ---------------------------------------------------------------------------

  const query = useQuery<AdminSupportCase[], Error>({
    /**
     * Centralized query key for the selected status.
     */
    queryKey: adminSupportQueryKeys.cases.byStatus(status),

    /**
     * Retrieve support cases filtered by status.
     */
    queryFn: () =>
      adminSupportApiFacade.cases.getByStatus(status),

    /**
     * Execute only when a status is provided.
     */
    enabled: Boolean(status),
  });

  // ---------------------------------------------------------------------------
  // Return
  // ---------------------------------------------------------------------------

  return query;
}
