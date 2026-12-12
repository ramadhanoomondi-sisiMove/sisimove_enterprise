
/* -----------------------------------------------------------------------------
 * sisiMove — Admin Support Cases By Category Hook
 * -----------------------------------------------------------------------------
 *
 * React Query hook for retrieving Support Cases filtered by category.
 *
 * Responsibilities:
 *
 * - Retrieve support cases matching a specified category.
 * - Use centralized Support Case query keys.
 * - Prevent execution when the category is unavailable.
 * - Expose React Query loading, fetching, error, and data states.
 *
 * Supported categories:
 *
 * - JOURNEY
 * - BOOKING
 * - PAYMENT
 * - WALLET
 * - REFUND
 * - TRUST
 * - VERIFICATION
 * - MESSAGING
 * - ACCOUNT
 * - SAFETY
 * - OTHER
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
  AdminSupportCaseCategory,
} from '../../models/enums';

// =============================================================================
// Admin Support Cases By Category Hook
// =============================================================================

/**
 * Retrieves support cases matching a specified category.
 *
 * @param category - Support Case category filter.
 * @returns React Query result containing matching support cases.
 */
export function useAdminSupportCasesByCategory(
  category: AdminSupportCaseCategory,
) {
  // ---------------------------------------------------------------------------
  // Support Cases Query
  // ---------------------------------------------------------------------------

  const query = useQuery<AdminSupportCase[], Error>({
    /**
     * Centralized query key for the selected category.
     */
    queryKey: adminSupportQueryKeys.cases.byCategory(category),

    /**
     * Retrieve support cases filtered by category.
     */
    queryFn: () =>
      adminSupportApiFacade.cases.getByCategory(category),

    /**
     * Execute only when a category is provided.
     */
    enabled: Boolean(category),
  });

  // ---------------------------------------------------------------------------
  // Return
  // ---------------------------------------------------------------------------

  return query;
}
