
import { useQuery } from '@tanstack/react-query';

import { adminPermissionsApi } from '../api';

// =============================================================================
// Query Keys
// =============================================================================

export const adminPermissionKeys = {
  all: ['admin', 'permissions'] as const,

  lists: () =>
    [...adminPermissionKeys.all, 'list'] as const,

  list: () =>
    [...adminPermissionKeys.lists(), 'collection'] as const,

  details: () =>
    [...adminPermissionKeys.all, 'detail'] as const,

  detail: (publicId: string) =>
    [
      ...adminPermissionKeys.details(),
      publicId.trim(),
    ] as const,
};

// =============================================================================
// Query Hook
// =============================================================================

export function useAdminPermissions() {
  const permissionsQuery = useQuery({
    queryKey: adminPermissionKeys.list(),

    queryFn: () =>
      adminPermissionsApi.getPermissions(),
  });

  return {
    permissions: permissionsQuery.data ?? [],

    data: permissionsQuery.data,

    query: permissionsQuery,

    isLoading: permissionsQuery.isLoading,
    isFetching: permissionsQuery.isFetching,
    isError: permissionsQuery.isError,
    error: permissionsQuery.error,

    refetch: permissionsQuery.refetch,
  };
}
