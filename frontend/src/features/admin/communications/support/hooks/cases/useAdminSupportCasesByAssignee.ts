
/* -----------------------------------------------------------------------------
 * sisiMove — Admin Support Cases By Assignee Hook
 * -----------------------------------------------------------------------------
 *
 * React Query hook for retrieving Support Cases assigned to a member.
 *
 * Responsibilities:
 *
 * - Retrieve support cases assigned to a specified member.
 * - Use centralized Support Case query keys.
 * - Prevent execution when the assignee public ID is unavailable.
 * - Expose React Query loading, fetching, error, and data states.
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
// Admin Support Cases By Assignee Hook
// =============================================================================

/**
 * Retrieves support cases assigned to a specific member.
 *
 * @param assignedToPublicId - Public ID of the assigned member.
 * @returns React Query result containing matching support cases.
 */
export function useAdminSupportCasesByAssignee(
  assignedToPublicId: string,
) {
  // ---------------------------------------------------------------------------
  // Support Cases Query
  // ---------------------------------------------------------------------------

  const query = useQuery<AdminSupportCase[], Error>({
    /**
     * Centralized query key for the selected assignee.
     */
    queryKey: adminSupportQueryKeys.cases.byAssignee(
      assignedToPublicId,
    ),

    /**
     * Retrieve support cases assigned to the specified member.
     */
    queryFn: () =>
      adminSupportApiFacade.cases.getByAssignee(
        assignedToPublicId,
      ),

    /**
     * Execute only when a valid assignee public ID is provided.
     */
    enabled: Boolean(assignedToPublicId?.trim()),
  });

  // ---------------------------------------------------------------------------
  // Return
  // ---------------------------------------------------------------------------

  return query;
}
