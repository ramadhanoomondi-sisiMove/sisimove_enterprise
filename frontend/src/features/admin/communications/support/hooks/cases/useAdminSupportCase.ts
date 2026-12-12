
/* -----------------------------------------------------------------------------
 * sisiMove — Admin Support Case Hook
 * -----------------------------------------------------------------------------
 *
 * React Query hook for retrieving an individual Support Case record.
 *
 * Responsibilities:
 *
 * - Retrieve a support case using its public ID.
 * - Use centralized Support Case detail query keys.
 * - Prevent execution when the public ID is unavailable.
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
// Admin Support Case Hook
// =============================================================================

/**
 * Retrieves an individual support case.
 *
 * @param supportCasePublicId - Public ID of the support case.
 * @returns React Query result containing the requested support case.
 */
export function useAdminSupportCase(
  supportCasePublicId: string,
) {
  // ---------------------------------------------------------------------------
  // Support Case Query
  // ---------------------------------------------------------------------------

  const query = useQuery<AdminSupportCase, Error>({
    /**
     * Centralized query key for the individual support case.
     */
    queryKey: adminSupportQueryKeys.cases.detail(
      supportCasePublicId,
    ),

    /**
     * Retrieve the support case through the API facade.
     */
    queryFn: () =>
      adminSupportApiFacade.cases.getByPublicId(
        supportCasePublicId,
      ),

    /**
     * Execute only when a public ID is available.
     */
    enabled: Boolean(supportCasePublicId?.trim()),
  });

  // ---------------------------------------------------------------------------
  // Return
  // ---------------------------------------------------------------------------

  return query;
}
