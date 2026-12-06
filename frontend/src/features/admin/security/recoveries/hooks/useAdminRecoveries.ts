
// =============================================================================
// sisiMove Admin — Recoveries Query Hook
// =============================================================================
//
// Responsibilities:
// - Retrieve Recoveries through the authenticated Recoveries API.
// - Define shared Recovery query keys.
// - Expose loading, error and refetch states.
//
// Architecture:
// - API communication remains in adminRecoveriesApi.
// - TanStack Query manages server data and caching.
// - Backend determines the authenticated Identity and access scope.
// - No identity query parameter is supplied.
// - Frontend filtering and pagination remain client-side.
//
// =============================================================================

import { useQuery } from '@tanstack/react-query';

import { adminRecoveriesApi } from '../api';

import type {
  AdminRecovery,
} from '../models/admin-recovery.model';

// =============================================================================
// Query Keys
// =============================================================================

export const adminRecoveryKeys = {
  all: ['admin', 'security', 'recoveries'] as const,

  lists: () =>
    [...adminRecoveryKeys.all, 'list'] as const,

  list: () =>
    [...adminRecoveryKeys.lists(), 'directory'] as const,

  details: () =>
    [...adminRecoveryKeys.all, 'detail'] as const,

  detail: (publicId: string) =>
    [
      ...adminRecoveryKeys.details(),
      publicId.trim(),
    ] as const,
};

// =============================================================================
// Query Hook
// =============================================================================

/**
 * Retrieve Recoveries visible to the authenticated administrator.
 *
 * The backend remains responsible for authorization and data scoping.
 */
export function useAdminRecoveries() {
  const query = useQuery({
    queryKey: adminRecoveryKeys.list(),

    queryFn: (): Promise<AdminRecovery[]> =>
      adminRecoveriesApi.getRecoveries(),
  });

  return {
    recoveries: query.data ?? [],

    query,

    isLoading: query.isLoading,
    isFetching: query.isFetching,
    isError: query.isError,
    error: query.error,

    refetch: query.refetch,
  };
}
