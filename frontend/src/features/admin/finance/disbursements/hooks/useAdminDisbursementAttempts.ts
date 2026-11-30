
/**
 * -----------------------------------------------------------------------------
 * sisiMove Admin — Financial Disbursement Attempts Hook
 * -----------------------------------------------------------------------------
 *
 * Responsibilities:
 * - Fetch attempts belonging to a financial disbursement.
 * - Prevent requests when the owning disbursement identity is empty.
 * - Expose attempts query state.
 *
 * Architecture:
 * - Attempts are retrieved through their owning disbursement.
 * - API communication belongs to adminDisbursementsApi.
 * - Query identity belongs to adminDisbursementKeys.
 * - Attempt lifecycle operations are not introduced here.
 * -----------------------------------------------------------------------------
 */

import { useQuery } from '@tanstack/react-query';

import { adminDisbursementsApi } from '../api';

import { adminDisbursementKeys } from './admin-disbursement.keys';

// =============================================================================
// Attempts
// =============================================================================

/**
 * Fetch attempts belonging to one financial disbursement.
 *
 * Backend endpoint:
 * GET /financial-disbursements/:disbursementPublicId/attempts
 */
export function useAdminDisbursementAttempts(
  disbursementPublicId: string,
) {
  const normalizedPublicId = disbursementPublicId.trim();

  const result = useQuery({
    queryKey: adminDisbursementKeys.attempts(normalizedPublicId),

    queryFn: () =>
      adminDisbursementsApi.getAttempts(normalizedPublicId),

    enabled: normalizedPublicId.length > 0,
  });

  return {
    attempts: result.data ?? [],

    query: result,

    isLoading: result.isPending,

    isFetching: result.isFetching,

    isError: result.isError,

    error: result.error,

    refetch: result.refetch,
  };
}
