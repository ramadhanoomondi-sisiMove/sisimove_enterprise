
/* -----------------------------------------------------------------------------
 * sisiMove — Admin Support Case Resolution Hook
 * -----------------------------------------------------------------------------
 *
 * React Query hook for retrieving the resolution associated with a support case.
 *
 * Responsibilities:
 *
 * - Retrieve the resolution record for a specific support case.
 * - Use a consistent query key for resolution queries.
 * - Prevent requests when the support case public ID is missing.
 * - Expose query state to consuming components.
 *
 * -----------------------------------------------------------------------------
 */

'use client';

// =============================================================================
// Dependencies
// =============================================================================

import { useQuery } from '@tanstack/react-query';

import { adminSupportApiFacade } from '@/features/admin/communications/support/api';

import { adminSupportQueryKeys } from '@/features/admin/communications/support/api';

import type { AdminSupportResolution } from '@/features/admin/communications/support/models';

// =============================================================================
// Hook
// =============================================================================

/**
 * Retrieves the resolution associated with a support case.
 *
 * @param supportCasePublicId - Public ID of the support case.
 *
 * @returns React Query result containing the resolution or null.
 */
export function useAdminSupportCaseResolution(
  supportCasePublicId: string,
) {
  // ---------------------------------------------------------------------------
  // Query
  // ---------------------------------------------------------------------------

  return useQuery<AdminSupportResolution | null, Error>({
    queryKey: adminSupportQueryKeys.resolutions.byCase(
      supportCasePublicId,
    ),

    queryFn: () =>
      adminSupportApiFacade.resolutions.getByCase(
        supportCasePublicId,
      ),

    enabled: Boolean(supportCasePublicId?.trim()),
  });
}
