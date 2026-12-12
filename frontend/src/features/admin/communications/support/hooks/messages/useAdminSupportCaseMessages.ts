
/* -----------------------------------------------------------------------------
 * sisiMove — Admin Support Case Messages Hook
 * -----------------------------------------------------------------------------
 *
 * React Query hook for retrieving Support Case messages.
 *
 * Responsibilities:
 *
 * - Retrieve messages belonging to a specific support case.
 * - Use the Admin Support API facade.
 * - Use centralized Support Case message query keys.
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
  AdminSupportMessage,
} from '../../models';

// =============================================================================
// Admin Support Case Messages Hook
// =============================================================================

/**
 * Retrieves messages belonging to a support case.
 *
 * @param supportCasePublicId - Public ID of the support case.
 * @returns React Query result containing support case messages.
 */
export function useAdminSupportCaseMessages(
  supportCasePublicId: string,
) {
  // ---------------------------------------------------------------------------
  // Messages Query
  // ---------------------------------------------------------------------------

  const query = useQuery<AdminSupportMessage[], Error>({
    /**
     * Centralized query key for the selected case messages.
     */
    queryKey: adminSupportQueryKeys.messages.all(
      supportCasePublicId,
    ),

    /**
     * Retrieve messages through the API facade.
     */
    queryFn: () =>
      adminSupportApiFacade.messages.getAll(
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
