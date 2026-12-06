
// =============================================================================
// sisiMove Admin — Recovery Detail Hook
// =============================================================================
//
// Responsibilities:
// - Fetch one Recovery by public ID.
// - Prevent requests when the public ID is missing.
// - Expose Recovery loading, error and refetch states.
//
// Architecture:
// - API access remains in adminRecoveriesApi.
// - TanStack Query manages server data and caching.
// - Query keys are shared with useAdminRecoveries.
// - Backend enforces authorization and ownership.
//
// =============================================================================

import { useQuery } from '@tanstack/react-query';

import { adminRecoveriesApi } from '../api';

import {
  adminRecoveryKeys,
} from './useAdminRecoveries';

// =============================================================================
// Query Hook
// =============================================================================

export function useAdminRecovery(
  recoveryPublicId: string | undefined,
) {
  const publicId = recoveryPublicId?.trim() ?? '';

  const query = useQuery({
    queryKey: publicId
      ? adminRecoveryKeys.detail(publicId)
      : [
          ...adminRecoveryKeys.details(),
          'missing-public-id',
        ],

    queryFn: async () => {
      const recovery =
        await adminRecoveriesApi.getRecovery(publicId);

      if (!recovery) {
        throw new Error(
          `Recovery "${publicId}" was not found.`,
        );
      }

      return recovery;
    },

    enabled: publicId.length > 0,
  });

  return {
    recovery: query.data,

    query,

    isLoading: query.isLoading,
    isFetching: query.isFetching,
    isError: query.isError,
    error: query.error,

    refetch: query.refetch,
  };
}
