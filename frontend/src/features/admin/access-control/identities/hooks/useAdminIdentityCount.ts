
// -----------------------------------------------------------------------------
// sisiMove Admin — Identity Count Hook
// -----------------------------------------------------------------------------
//
// Responsibilities:
// - Retrieve the total Identity count.
// - Expose loading, error and refetch states.
//
// Architecture:
// - API access remains in adminIdentitiesApi.
// - TanStack Query manages server data and caching.
// - The backend response is a number.
//
// -----------------------------------------------------------------------------

import { useQuery } from '@tanstack/react-query';

import { adminIdentitiesApi } from '../api';

import {
  adminIdentityKeys,
} from './useAdminIdentities';

// =============================================================================
// Query Hook
// =============================================================================

export function useAdminIdentityCount() {
  const query = useQuery({
    queryKey: adminIdentityKeys.counts(),

    queryFn: (): Promise<number> =>
      adminIdentitiesApi.getIdentityCount(),
  });

  return {
    totalIdentities: query.data ?? 0,

    count: query.data,

    query,

    isLoading: query.isLoading,
    isFetching: query.isFetching,
    isError: query.isError,
    error: query.error,

    refetch: query.refetch,
  };
}
