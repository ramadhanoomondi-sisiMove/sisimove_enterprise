
// -----------------------------------------------------------------------------
// sisiMove Admin — Authentications Query Hook
// -----------------------------------------------------------------------------
//
// Responsibilities:
// - Retrieve multiple Authentications using their known public IDs.
// - Execute requests through the authenticated Authentication API.
// - Reuse shared Authentication query keys.
// - Expose individual query states and combined results.
//
// Architecture:
// - No speculative Authentication directory endpoint.
// - No server-side pagination.
// - TanStack Query manages server data and caching.
// - API communication remains in the API layer.
//
// -----------------------------------------------------------------------------

import { useQueries } from '@tanstack/react-query';

import { adminAuthenticationsApi } from '../api';

import type {
  AdminAuthentication,
} from '../models/admin-authentication.model';

// =============================================================================
// Query Keys
// =============================================================================

export const adminAuthenticationKeys = {
  all: ['admin', 'authentications'] as const,

  details: () =>
    [...adminAuthenticationKeys.all, 'detail'] as const,

  detail: (publicId: string) =>
    [
      ...adminAuthenticationKeys.details(),
      publicId.trim(),
    ] as const,

  byIdentity: (identityPublicId: string) =>
    [
      ...adminAuthenticationKeys.all,
      'identity',
      identityPublicId.trim(),
    ] as const,
};

// =============================================================================
// Query Hook
// =============================================================================

/**
 * Retrieve Authentications for a collection of known public IDs.
 *
 * This is a client-side batch of detail requests, not a directory query.
 */
export function useAdminAuthentications(
  authenticationPublicIds: readonly string[] = [],
) {
  const publicIds = Array.from(
    new Set(
      authenticationPublicIds
        .map((publicId) => publicId.trim())
        .filter((publicId) => publicId.length > 0),
    ),
  );

  const queries = useQueries({
    queries: publicIds.map((publicId) => ({
      queryKey: adminAuthenticationKeys.detail(publicId),

      queryFn: async (): Promise<AdminAuthentication> => {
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
    })),
  });

  const authentications = queries.flatMap((query) =>
    query.data ? [query.data] : [],
  );

  const errors = queries
    .filter((query) => query.isError)
    .map((query) => query.error);

  return {
    authentications,

    queries,

    requestedCount: publicIds.length,
    loadedCount: authentications.length,

    isLoading: queries.some((query) => query.isLoading),
    isFetching: queries.some((query) => query.isFetching),
    isError: errors.length > 0,
    errors,

    refetch: async () =>
      Promise.all(
        queries.map((query) => query.refetch()),
      ),
  };
}
