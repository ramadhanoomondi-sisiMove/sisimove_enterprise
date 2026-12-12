
/* -----------------------------------------------------------------------------
 * sisiMove — Admin Support Cases By Reference Hook
 * -----------------------------------------------------------------------------
 *
 * React Query hook for retrieving Support Cases by reference.
 *
 * Responsibilities:
 *
 * - Retrieve support cases associated with a reference.
 * - Accept a reference type and reference public ID.
 * - Use centralized Support Case query keys.
 * - Prevent execution when required reference values are unavailable.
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
// Admin Support Cases By Reference Hook
// =============================================================================

/**
 * Retrieves support cases associated with a specific reference.
 *
 * @param referenceType - Type of the referenced entity.
 * @param referencePublicId - Public ID of the referenced entity.
 * @returns React Query result containing matching support cases.
 */
export function useAdminSupportCasesByReference(
  referenceType: string,
  referencePublicId: string,
) {
  // ---------------------------------------------------------------------------
  // Support Cases Query
  // ---------------------------------------------------------------------------

  const query = useQuery<AdminSupportCase[], Error>({
    /**
     * Centralized query key for the selected reference.
     */
    queryKey: adminSupportQueryKeys.cases.byReference(
      referenceType,
      referencePublicId,
    ),

    /**
     * Retrieve support cases associated with the reference.
     */
    queryFn: () =>
      adminSupportApiFacade.cases.getByReference(
        referenceType,
        referencePublicId,
      ),

    /**
     * Execute only when both reference values are provided.
     */
    enabled:
      Boolean(referenceType?.trim()) &&
      Boolean(referencePublicId?.trim()),
  });

  // ---------------------------------------------------------------------------
  // Return
  // ---------------------------------------------------------------------------

  return query;
}
