
/* -----------------------------------------------------------------------------
 * sisiMove — Admin Support Case Evidence Hook
 * -----------------------------------------------------------------------------
 *
 * React Query hook for retrieving Support Case evidence records.
 *
 * Responsibilities:
 *
 * - Retrieve evidence belonging to a specific support case.
 * - Use the Admin Support API facade.
 * - Use centralized Support Case evidence query keys.
 * - Prevent execution when the support case public ID is unavailable.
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
  AdminSupportEvidence,
} from '../../models';

// =============================================================================
// Admin Support Case Evidence Hook
// =============================================================================

/**
 * Retrieves evidence records belonging to a support case.
 *
 * @param supportCasePublicId - Public ID of the support case.
 * @returns React Query result containing support case evidence.
 */
export function useAdminSupportCaseEvidence(
  supportCasePublicId: string,
) {
  // ---------------------------------------------------------------------------
  // Evidence Query
  // ---------------------------------------------------------------------------

  const query = useQuery<AdminSupportEvidence[], Error>({
    /**
     * Centralized query key for the selected case evidence.
     */
    queryKey: adminSupportQueryKeys.evidence.all(
      supportCasePublicId,
    ),

    /**
     * Retrieve evidence through the API facade.
     */
    queryFn: () =>
      adminSupportApiFacade.evidence.getAll(
        supportCasePublicId,
      ),

    /**
     * Execute only when a valid support case public ID is provided.
     */
    enabled: Boolean(supportCasePublicId?.trim()),
  });

  // ---------------------------------------------------------------------------
  // Return
  // ---------------------------------------------------------------------------

  return query;
}
