
/* -----------------------------------------------------------------------------
 * sisiMove — Admin Support Case Participants Hook
 * -----------------------------------------------------------------------------
 *
 * React Query hook for retrieving Support Case participants.
 *
 * Responsibilities:
 *
 * - Retrieve participants belonging to a specific support case.
 * - Use the Admin Support API facade.
 * - Use centralized Support Case participant query keys.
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
  AdminSupportParticipant,
} from '../../models';

// =============================================================================
// Admin Support Case Participants Hook
// =============================================================================

/**
 * Retrieves participants belonging to a support case.
 *
 * @param supportCasePublicId - Public ID of the support case.
 * @returns React Query result containing support case participants.
 */
export function useAdminSupportCaseParticipants(
  supportCasePublicId: string,
) {
  // ---------------------------------------------------------------------------
  // Participants Query
  // ---------------------------------------------------------------------------

  const query = useQuery<AdminSupportParticipant[], Error>({
    /**
     * Centralized query key for the selected case participants.
     */
    queryKey: adminSupportQueryKeys.participants.all(
      supportCasePublicId,
    ),

    /**
     * Retrieve participants through the API facade.
     */
    queryFn: () =>
      adminSupportApiFacade.participants.getAll(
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
