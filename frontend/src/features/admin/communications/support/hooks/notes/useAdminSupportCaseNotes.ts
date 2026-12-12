
/* -----------------------------------------------------------------------------
 * sisiMove — Admin Support Case Notes Hook
 * -----------------------------------------------------------------------------
 *
 * React Query hook for retrieving Support Case internal notes.
 *
 * Responsibilities:
 *
 * - Retrieve notes belonging to a specific support case.
 * - Use the Admin Support API facade.
 * - Use centralized Support Case note query keys.
 * - Prevent execution when the support case public ID is unavailable.
 * - Expose React Query loading, fetching, error, and data states.
 *
 * Important:
 *
 * - Notes are internal support case records.
 * - Backend permissions determine which users can retrieve notes.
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
  AdminSupportNote,
} from '../../models';

// =============================================================================
// Admin Support Case Notes Hook
// =============================================================================

/**
 * Retrieves internal notes belonging to a support case.
 *
 * @param supportCasePublicId - Public ID of the support case.
 * @returns React Query result containing support case notes.
 */
export function useAdminSupportCaseNotes(
  supportCasePublicId: string,
) {
  // ---------------------------------------------------------------------------
  // Notes Query
  // ---------------------------------------------------------------------------

  const query = useQuery<AdminSupportNote[], Error>({
    /**
     * Centralized query key for the selected case notes.
     */
    queryKey: adminSupportQueryKeys.notes.all(
      supportCasePublicId,
    ),

    /**
     * Retrieve notes through the API facade.
     */
    queryFn: () =>
      adminSupportApiFacade.notes.getAll(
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
