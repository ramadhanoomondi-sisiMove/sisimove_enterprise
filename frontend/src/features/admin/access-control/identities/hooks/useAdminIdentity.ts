
// -----------------------------------------------------------------------------
// sisiMove Admin — Identity Detail Hook
// -----------------------------------------------------------------------------
//
// Responsibilities:
// - Fetch one Identity by public ID.
// - Prevent requests when the public ID is missing.
// - Expose Identity loading, error and refetch states.
//
// Architecture:
// - API access remains in adminIdentitiesApi.
// - TanStack Query manages server data and caching.
// - Query keys are shared with useAdminIdentities.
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

export function useAdminIdentity(
  identityPublicId: string | undefined,
) {
  const publicId = identityPublicId?.trim() ?? '';

  const query = useQuery({
    queryKey: publicId
      ? adminIdentityKeys.detail(publicId)
      : [
          ...adminIdentityKeys.details(),
          'missing-public-id',
        ],

    queryFn: async () => {
      const identity =
        await adminIdentitiesApi.getIdentity(publicId);

      if (!identity) {
        throw new Error(
          `Identity "${publicId}" was not found.`,
        );
      }

      return identity;
    },

    enabled: publicId.length > 0,
  });

  return {
    identity: query.data,

    query,

    isLoading: query.isLoading,
    isFetching: query.isFetching,
    isError: query.isError,
    error: query.error,

    refetch: query.refetch,
  };
}
