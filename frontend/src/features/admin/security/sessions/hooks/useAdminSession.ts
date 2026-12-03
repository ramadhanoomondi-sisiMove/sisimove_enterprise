
// -----------------------------------------------------------------------------
// sisiMove Admin — Session Detail Hook
// -----------------------------------------------------------------------------
//
// Responsibilities:
// - Fetch one Session by public ID.
// - Prevent requests when the public ID is missing.
// - Expose Session loading, error and refetch states.
//
// Architecture:
// - API access remains in the API layer.
// - TanStack Query manages server data and caching.
// - Query keys are shared with useAdminSessions.
//
// -----------------------------------------------------------------------------

import { useQuery } from '@tanstack/react-query';

import { adminSessionsApi } from '../api';

import {
  adminSessionKeys,
} from './useAdminSessions';

// =============================================================================
// Query Hook
// =============================================================================

export function useAdminSession(
  sessionPublicId: string | undefined,
) {
  const publicId = sessionPublicId?.trim() ?? '';

  const query = useQuery({
    queryKey: publicId
      ? adminSessionKeys.detail(publicId)
      : [
          ...adminSessionKeys.details(),
          'missing-public-id',
        ],

    queryFn: async () => {
      const session =
        await adminSessionsApi.getSession(publicId);

      if (!session) {
        throw new Error(
          `Session "${publicId}" was not found.`,
        );
      }

      return session;
    },

    enabled: publicId.length > 0,
  });

  return {
    session: query.data,

    query,

    isLoading: query.isLoading,
    isFetching: query.isFetching,
    isError: query.isError,
    error: query.error,

    refetch: query.refetch,
  };
}
