import { useQuery } from '@tanstack/react-query';

import { adminRolesApi } from '../api';

import type { AdminRoleFilters } from '../models/admin-role-filters.model';

// =============================================================================
// Query Keys
// =============================================================================

export const adminRoleKeys = {
  all: ['admin', 'roles'] as const,

  lists: () =>
    [...adminRoleKeys.all, 'list'] as const,

  list: (filters?: AdminRoleFilters) =>
    [
      ...adminRoleKeys.lists(),
      filters ?? {},
    ] as const,

  details: () =>
    [...adminRoleKeys.all, 'detail'] as const,

  detail: (publicId: string) =>
    [
      ...adminRoleKeys.details(),
      publicId.trim(),
    ] as const,
};

// =============================================================================
// Query Hook
// =============================================================================

export function useAdminRoles(
  filters?: AdminRoleFilters,
) {
  const rolesQuery = useQuery({
    queryKey: adminRoleKeys.list(filters),

    queryFn: () =>
      adminRolesApi.getAll(filters),
  });

  return {
    roles: rolesQuery.data ?? [],

    data: rolesQuery.data,

    query: rolesQuery,

    isLoading: rolesQuery.isLoading,
    isFetching: rolesQuery.isFetching,
    isError: rolesQuery.isError,
    error: rolesQuery.error,

    refetch: rolesQuery.refetch,
  };
}