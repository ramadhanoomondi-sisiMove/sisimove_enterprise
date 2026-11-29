/**
 * -----------------------------------------------------------------------------
 * sisiMove Admin — Financial Settlement Items Hook
 * -----------------------------------------------------------------------------
 *
 * Responsibilities:
 * - Fetch Settlement Items for a Financial Settlement.
 * - Prevent requests when the settlement public ID is missing.
 * - Expose item loading, error and refetch states.
 *
 * Architecture:
 * - API access remains in AdminSettlementsApi.
 * - TanStack Query manages server data and caching.
 * - Item query keys are shared with item operation invalidation.
 * -----------------------------------------------------------------------------
 */

import { useQuery } from '@tanstack/react-query';

import { adminSettlementsApi } from '../api';

import { adminSettlementKeys } from './useAdminSettlements';

// -----------------------------------------------------------------------------
// Query Hook
// -----------------------------------------------------------------------------

export function useAdminSettlementItems(
  settlementPublicId: string | undefined,
) {
  const publicId = settlementPublicId?.trim() ?? '';

  const query = useQuery({
    queryKey: publicId
      ? adminSettlementKeys.items(publicId)
      : [
          ...adminSettlementKeys.all,
          'items',
          'missing-public-id',
        ],

    queryFn: () =>
      adminSettlementsApi.getItems(publicId),

    enabled: publicId.length > 0,
  });

  return {
    items: query.data ?? [],

    query,
    isLoading: query.isLoading,
    isFetching: query.isFetching,
    isError: query.isError,
    error: query.error,
    refetch: query.refetch,
  };
}