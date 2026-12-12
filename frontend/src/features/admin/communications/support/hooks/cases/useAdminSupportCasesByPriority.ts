
/* -----------------------------------------------------------------------------
 * sisiMove — Admin Support Cases By Priority Hook
 * -----------------------------------------------------------------------------
 *
 * React Query hook for retrieving Support Cases filtered by priority.
 *
 * Responsibilities:
 *
 * - Retrieve support cases matching a specified priority.
 * - Use centralized Support Case query keys.
 * - Prevent execution when the priority is unavailable.
 * - Expose React Query loading, fetching, error, and data states.
 *
 * Supported priorities:
 *
 * - LOW
 * - NORMAL
 * - HIGH
 * - URGENT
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
  AdminSupportCasePriority,
} from '../../models/enums';

// =============================================================================
// Admin Support Cases By Priority Hook
// =============================================================================

/**
 * Retrieves support cases matching a specified priority.
 *
 * @param priority - Support Case priority filter.
 * @returns React Query result containing matching support cases.
 */
export function useAdminSupportCasesByPriority(
  priority: AdminSupportCasePriority,
) {
  // ---------------------------------------------------------------------------
  // Support Cases Query
  // ---------------------------------------------------------------------------

  const query = useQuery<AdminSupportCase[], Error>({
    /**
     * Centralized query key for the selected priority.
     */
    queryKey: adminSupportQueryKeys.cases.byPriority(priority),

    /**
     * Retrieve support cases filtered by priority.
     */
    queryFn: () =>
      adminSupportApiFacade.cases.getByPriority(priority),

    /**
     * Execute only when a priority is provided.
     */
    enabled: Boolean(priority),
  });

  // ---------------------------------------------------------------------------
  // Return
  // ---------------------------------------------------------------------------

  return query;
}
