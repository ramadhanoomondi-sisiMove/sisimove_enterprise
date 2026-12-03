
// -----------------------------------------------------------------------------
// sisiMove Admin — Active Sessions Hook
// -----------------------------------------------------------------------------
//
// Responsibilities:
// - Retrieve active Sessions for the authenticated identity.
// - Reuse shared Session query keys.
// - Expose loading, error and refetch states.
//
// Architecture:
// - The backend determines the authenticated identity.
// - No identity query parameter is supplied.
// - API communication remains in adminSessionsApi.
// - TanStack Query manages server data and caching.
//
// -----------------------------------------------------------------------------

import { useQuery } from '@tanstack/react-query';

import { adminSessionsApi } from '../api';

import {
  adminSessionKeys,
} from './useAdminSessions';

import type {
  AdminSession,
} from '../models/admin-session.model';

// =============================================================================
// Query Hook
// =============================================================================

export function useAdminActiveSessions() {
  const query = useQuery({
    queryKey: adminSessionKeys.active(),

    queryFn: (): Promise<AdminSession[]> =>
      adminSessionsApi.getActiveSessions(),
  });

  return {
    sessions: query.data ?? [],

    query,

    isLoading: query.isLoading,
    isFetching: query.isFetching,
    isError: query.isError,
    error: query.error,

    refetch: query.refetch,
  };
}
