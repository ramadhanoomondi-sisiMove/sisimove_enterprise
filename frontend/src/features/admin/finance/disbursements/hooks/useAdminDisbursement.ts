
/**
 * -----------------------------------------------------------------------------
 * sisiMove Admin — Financial Disbursement Detail Hook
 * -----------------------------------------------------------------------------
 *
 * Responsibilities:
 * - Fetch one financial disbursement by public ID.
 * - Prevent requests when the supplied identity is empty.
 * - Expose detail query state.
 *
 * Architecture:
 * - API communication belongs to adminDisbursementsApi.
 * - Query identity belongs to adminDisbursementKeys.
 * - Backend authorization remains authoritative.
 * -----------------------------------------------------------------------------
 */

import { useQuery } from '@tanstack/react-query';

import { adminDisbursementsApi } from '../api';

import { adminDisbursementKeys } from './admin-disbursement.keys';

// =============================================================================
// Detail
// =============================================================================

/**
 * Fetch one financial disbursement.
 *
 * Backend endpoint:
 * GET /financial-disbursements/:disbursementPublicId
 */
export function useAdminDisbursement(
  disbursementPublicId: string,
) {
  const normalizedPublicId = disbursementPublicId.trim();

  const result = useQuery({
    queryKey: adminDisbursementKeys.detail(normalizedPublicId),

    queryFn: () =>
      adminDisbursementsApi.getByPublicId(normalizedPublicId),

    enabled: normalizedPublicId.length > 0,
  });

  return {
    disbursement: result.data,

    query: result,

    isLoading: result.isPending,

    isFetching: result.isFetching,

    isError: result.isError,

    error: result.error,

    refetch: result.refetch,
  };
}
