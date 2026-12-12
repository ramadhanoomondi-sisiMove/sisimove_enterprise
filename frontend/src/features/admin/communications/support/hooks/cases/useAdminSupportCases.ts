
/* -----------------------------------------------------------------------------
 * sisiMove — Admin Support Cases Hook
 * -----------------------------------------------------------------------------
 *
 * React Query hook for retrieving all Support Case records.
 *
 * Responsibilities:
 *
 * - Retrieve all support cases through the Admin Support API facade.
 * - Use centralized Support Case query keys.
 * - Expose React Query loading, fetching, error, and data states.
 * - Maintain consistent caching across Admin Support components.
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
// Admin Support Cases Hook
// =============================================================================

/**
 * Retrieves all support cases available to the authenticated admin.
 *
 * The backend applies the authenticated user's permissions and access
 * restrictions when returning support case records.
 *
 * @returns React Query result containing AdminSupportCase records.
 */
export function useAdminSupportCases() {
  // ---------------------------------------------------------------------------
  // Support Cases Query
  // ---------------------------------------------------------------------------

  const query = useQuery<AdminSupportCase[], Error>({
    /**
     * Centralized query key for the complete support case collection.
     */
    queryKey: adminSupportQueryKeys.cases.list(),

    /**
     * Retrieve support cases through the API facade.
     */
    queryFn: () => adminSupportApiFacade.cases.getAll(),
  });

  // ---------------------------------------------------------------------------
  // Return
  // ---------------------------------------------------------------------------

  return query;
}
