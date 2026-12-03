
// -----------------------------------------------------------------------------
// sisiMove Admin — Sessions Query Hook
// -----------------------------------------------------------------------------
//
// Responsibilities:
// - Retrieve Sessions through the administrative Sessions API.
// - Support the backend's identityPublicId query parameter.
// - Define shared Session query keys.
// - Expose Session loading, error and refetch states.
//
// Architecture:
// - API communication remains in adminSessionsApi.
// - TanStack Query manages server data and caching.
// - Additional directory filtering and pagination remain client-side.
//
// -----------------------------------------------------------------------------

import { useQuery } from '@tanstack/react-query';

import { adminSessionsApi } from '../api';

import type {
  AdminSession,
} from '../models/admin-session.model';

import type {
  AdminSessionQuery,
} from '../models/admin-session-query.model';

// =============================================================================
// Query Keys
// =============================================================================

export const adminSessionKeys = {
  all: ['admin', 'sessions'] as const,

  lists: () =>
    [...adminSessionKeys.all, 'list'] as const,

  list: (query: AdminSessionQuery = {}) =>
    [
      ...adminSessionKeys.lists(),
      query.identityPublicId?.trim() ?? '',
    ] as const,

  active: () =>
    [...adminSessionKeys.all, 'active'] as const,

  details: () =>
    [...adminSessionKeys.all, 'detail'] as const,

  detail: (publicId: string) =>
    [
      ...adminSessionKeys.details(),
      publicId.trim(),
    ] as const,
};

// =============================================================================
// Query Hook
// =============================================================================

/**
 * Retrieve the Sessions directory.
 *
 * The backend currently supports identityPublicId as the only
 * directory query parameter.
 */
export function useAdminSessions(
  query: AdminSessionQuery = {},
) {
  const identityPublicId =
    query.identityPublicId?.trim() ?? '';

  const normalizedQuery: AdminSessionQuery =
    identityPublicId
      ? { identityPublicId }
      : {};

  const sessionsQuery = useQuery({
    queryKey: adminSessionKeys.list(normalizedQuery),

    queryFn: (): Promise<AdminSession[]> =>
      adminSessionsApi.getSessions(normalizedQuery),
  });

  return {
    sessions: sessionsQuery.data ?? [],

    query: sessionsQuery,

    isLoading: sessionsQuery.isLoading,
    isFetching: sessionsQuery.isFetching,
    isError: sessionsQuery.isError,
    error: sessionsQuery.error,

    refetch: sessionsQuery.refetch,
  };
}
