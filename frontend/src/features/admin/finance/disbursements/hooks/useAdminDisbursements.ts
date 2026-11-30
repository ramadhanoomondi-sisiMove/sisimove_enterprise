
/**
 * -----------------------------------------------------------------------------
 * sisiMove Admin — Financial Disbursements Collection Hook
 * -----------------------------------------------------------------------------
 *
 * Responsibilities:
 * - Fetch financial disbursements through GET /financial-disbursements.
 * - Support server-side filtering, sorting and pagination.
 * - Expose collection records and pagination metadata.
 *
 * Architecture:
 * - API communication belongs to adminDisbursementsApi.
 * - Query identity belongs to adminDisbursementKeys.
 * - Backend filtering, sorting and pagination remain authoritative.
 * -----------------------------------------------------------------------------
 */

import { useQuery } from '@tanstack/react-query';

import { adminDisbursementsApi } from '../api';

import { adminDisbursementKeys } from './admin-disbursement.keys';

import type { AdminDisbursementQuery } from '../models';

// =============================================================================
// Collection
// =============================================================================

/**
 * Fetch a paginated collection of financial disbursements.
 *
 * Backend endpoint:
 * GET /financial-disbursements
 *
 * The authenticated caller must have financial-disbursement:read permission.
 */
export function useAdminDisbursements(
  query: AdminDisbursementQuery,
) {
  const result = useQuery({
    queryKey: adminDisbursementKeys.collection(query),

    queryFn: () =>
      adminDisbursementsApi.getAll(query),
  });

  return {
    disbursements: result.data?.items ?? [],

    totalItems: result.data?.totalItems ?? 0,

    page: result.data,

    query: result,

    isLoading: result.isPending,

    isFetching: result.isFetching,

    isError: result.isError,

    error: result.error,

    refetch: result.refetch,
  };
}
