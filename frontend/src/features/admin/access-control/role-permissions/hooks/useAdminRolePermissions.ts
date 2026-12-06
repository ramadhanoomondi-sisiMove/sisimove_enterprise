import { useQuery } from '@tanstack/react-query';

import { adminRolePermissionsApi } from '../api';

// =============================================================================
// Query Keys
// =============================================================================

export const adminRolePermissionKeys = {
  all: ['admin', 'role-permissions'] as const,

  lists: () =>
    [...adminRolePermissionKeys.all, 'list'] as const,

  list: () =>
    [...adminRolePermissionKeys.lists()] as const,

  details: () =>
    [...adminRolePermissionKeys.all, 'detail'] as const,

  detail: (publicId: string) =>
    [
      ...adminRolePermissionKeys.details(),
      publicId.trim(),
    ] as const,
};

// =============================================================================
// Query Hook
// =============================================================================

export function useAdminRolePermissions() {
  const rolePermissionsQuery = useQuery({
    queryKey: adminRolePermissionKeys.list(),

    queryFn: () =>
      adminRolePermissionsApi.getAll(),
  });

  return {
    rolePermissions: rolePermissionsQuery.data ?? [],

    data: rolePermissionsQuery.data,

    query: rolePermissionsQuery,

    isLoading: rolePermissionsQuery.isLoading,
    isFetching: rolePermissionsQuery.isFetching,
    isError: rolePermissionsQuery.isError,
    error: rolePermissionsQuery.error,

    refetch: rolePermissionsQuery.refetch,
  };
}