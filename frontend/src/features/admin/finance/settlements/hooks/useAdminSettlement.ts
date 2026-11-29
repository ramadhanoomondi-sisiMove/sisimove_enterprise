/**
 * -----------------------------------------------------------------------------
 * sisiMove Admin — Financial Settlement Detail Hook
 * -----------------------------------------------------------------------------
 *
 * Responsibilities:
 * - Fetch one Financial Settlement by public ID.
 * - Prevent requests when the public ID is missing.
 * - Expose settlement loading, error and refetch states.
 *
 * Architecture:
 * - API access remains in AdminSettlementsApi.
 * - TanStack Query manages server data and caching.
 * - Query keys are shared with useAdminSettlements.
 * -----------------------------------------------------------------------------
 */

import { useQuery } from '@tanstack/react-query';

import { adminSettlementsApi } from '../api';

import { adminSettlementKeys } from './useAdminSettlements';

// -----------------------------------------------------------------------------
// Query Hook
// -----------------------------------------------------------------------------

export function useAdminSettlement(
  settlementPublicId: string | undefined,
) {
  const publicId = settlementPublicId?.trim() ?? '';

  const query = useQuery({
    queryKey: publicId
      ? adminSettlementKeys.detail(publicId)
      : [
          ...adminSettlementKeys.details(),
          'missing-public-id',
        ],

    queryFn: async () => {
      const settlement = await adminSettlementsApi.get(publicId);

      if (!settlement) {
        throw new Error(
          `Financial Settlement "${publicId}" was not found.`,
        );
      }

      return settlement;
    },

    enabled: publicId.length > 0,
  });

  return {
    settlement: query.data,

    query,
    isLoading: query.isLoading,
    isFetching: query.isFetching,
    isError: query.isError,
    error: query.error,
    refetch: query.refetch,
  };
}