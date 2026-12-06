
import { useQuery } from '@tanstack/react-query';

import { adminIdentitiesApi } from '../api';

import type {
  AdminIdentityQuery,
} from '../models/admin-identity-query.model';

import type {
  AdminIdentityPage,
} from '../models/admin-identity-page.model';

// =============================================================================
// Query Keys
// =============================================================================

export const adminIdentityKeys = {
  all: ['admin', 'identities'] as const,

  lists: () =>
    [...adminIdentityKeys.all, 'list'] as const,

  list: (query: AdminIdentityQuery = {}) =>
    [
      ...adminIdentityKeys.lists(),
      'directory',
      query,
    ] as const,

  counts: () =>
    [...adminIdentityKeys.all, 'count'] as const,

  details: () =>
    [...adminIdentityKeys.all, 'detail'] as const,

  detail: (publicId: string) =>
    [
      ...adminIdentityKeys.details(),
      publicId.trim(),
    ] as const,

  roleAssignments: (publicId: string) =>
    [
      ...adminIdentityKeys.detail(publicId),
      'roles',
    ] as const,
};

// =============================================================================
// Query Hook
// =============================================================================

export function useAdminIdentities(
  query: AdminIdentityQuery = {},
) {
  const identitiesQuery = useQuery({
    queryKey: adminIdentityKeys.list(query),

    queryFn: (): Promise<AdminIdentityPage> =>
      adminIdentitiesApi.getIdentities(query),
  });

  return {
    identities: identitiesQuery.data?.items ?? [],

    page: identitiesQuery.data?.page ?? query.page ?? 1,

    pageSize:
      identitiesQuery.data?.pageSize ?? query.pageSize ?? 20,

    totalItems: identitiesQuery.data?.totalItems ?? 0,

    totalPages: identitiesQuery.data?.totalPages ?? 0,

    data: identitiesQuery.data,

    query: identitiesQuery,

    isLoading: identitiesQuery.isLoading,
    isFetching: identitiesQuery.isFetching,
    isError: identitiesQuery.isError,
    error: identitiesQuery.error,

    refetch: identitiesQuery.refetch,
  };
}
