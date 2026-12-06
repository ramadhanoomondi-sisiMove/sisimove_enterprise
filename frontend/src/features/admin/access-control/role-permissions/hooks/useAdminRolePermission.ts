import { useQuery } from '@tanstack/react-query';

import { adminRolePermissionsApi } from '../api';

import {
  adminRolePermissionKeys,
} from './useAdminRolePermissions';

// =============================================================================
// Query Hook
// =============================================================================

export function useAdminRolePermission(
  rolePermissionPublicId: string | undefined,
) {
  const publicId = rolePermissionPublicId?.trim() ?? '';

  const query = useQuery({
    queryKey: publicId
      ? adminRolePermissionKeys.detail(publicId)
      : [
          ...adminRolePermissionKeys.details(),
          'missing-public-id',
        ],

    queryFn: async () => {
      const rolePermission =
        await adminRolePermissionsApi.getByPublicId(publicId);

      if (!rolePermission) {
        throw new Error(
          `Role permission "${publicId}" was not found.`,
        );
      }

      return rolePermission;
    },

    enabled: publicId.length > 0,
  });

  return {
    rolePermission: query.data,

    query,

    isLoading: query.isLoading,
    isFetching: query.isFetching,
    isError: query.isError,
    error: query.error,

    refetch: query.refetch,
  };
}