
/* -----------------------------------------------------------------------------
 * sisiMove — Admin Support Cases By Requester Hook
 * -----------------------------------------------------------------------------
 *
 * React Query hook for retrieving Support Cases by requester.
 *
 * Responsibilities:
 *
 * - Retrieve support cases associated with a requester.
 * - Use the requester's public ID as the filter.
 * - Use centralized Support Case query keys.
 * - Prevent execution when the requester public ID is unavailable.
 * - Expose React Query loading, fetching, error, and data states.
 *
 * Important:
 *
 * - The backend applies authenticated-identity restrictions to this query.
 * - The frontend must not assume that supplying another member's public ID
 *   overrides the backend's access controls.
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
// Admin Support Cases By Requester Hook
// =============================================================================

/**
 * Retrieves support cases associated with a requester.
 *
 * @param requesterPublicId - Public ID of the requester.
 * @returns React Query result containing matching support cases.
 */
export function useAdminSupportCasesByRequester(
  requesterPublicId: string,
) {
  // ---------------------------------------------------------------------------
  // Support Cases Query
  // ---------------------------------------------------------------------------

  const query = useQuery<AdminSupportCase[], Error>({
    /**
     * Centralized query key for the selected requester.
     */
    queryKey: adminSupportQueryKeys.cases.byRequester(
      requesterPublicId,
    ),

    /**
     * Retrieve support cases associated with the requester.
     */
    queryFn: () =>
      adminSupportApiFacade.cases.getByRequester(
        requesterPublicId,
      ),

    /**
     * Execute only when a valid requester public ID is provided.
     */
    enabled: Boolean(requesterPublicId?.trim()),
  });

  // ---------------------------------------------------------------------------
  // Return
  // ---------------------------------------------------------------------------

  return query;
}
