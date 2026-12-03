
// -----------------------------------------------------------------------------
// sisiMove Admin — Authentication Detail Hook
// -----------------------------------------------------------------------------
//
// Responsibilities:
// - Fetch one Authentication by public ID.
// - Prevent requests when the public ID is missing.
// - Expose Authentication loading, error and refetch states.
//
// Architecture:
// - API access remains in the API layer.
// - TanStack Query manages server data and caching.
// - Query keys are shared with useAdminAuthentications.
//
// -----------------------------------------------------------------------------

import { useQuery } from '@tanstack/react-query';

import { adminAuthenticationsApi } from '../api';

import {
  adminAuthenticationKeys,
} from './useAdminAuthentications';

// =============================================================================
// Query Hook
// =============================================================================

export function useAdminAuthentication(
  authenticationPublicId: string | undefined,
) {
  const publicId = authenticationPublicId?.trim() ?? '';

  const query = useQuery({
    queryKey: publicId
      ? adminAuthenticationKeys.detail(publicId)
      : [
          ...adminAuthenticationKeys.details(),
          'missing-public-id',
        ],

    queryFn: async () => {
      const authentication =
        await adminAuthenticationsApi.getByPublicId(publicId);

      if (!authentication) {
        throw new Error(
          `Authentication "${publicId}" was not found.`,
        );
      }

      return authentication;
    },

    enabled: publicId.length > 0,
  });

  return {
    authentication: query.data,

    query,
    isLoading: query.isLoading,
    isFetching: query.isFetching,
    isError: query.isError,
    error: query.error,
    refetch: query.refetch,
  };
}
