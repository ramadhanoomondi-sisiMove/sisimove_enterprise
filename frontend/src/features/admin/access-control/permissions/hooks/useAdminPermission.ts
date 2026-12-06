
import { useQuery } from '@tanstack/react-query';

import { adminPermissionsApi } from '../api';

import {
  adminPermissionKeys,
} from './useAdminPermissions';

// =============================================================================
// Query Hook
// =============================================================================

export function useAdminPermission(
  permissionPublicId: string | undefined,
) {
  const publicId = permissionPublicId?.trim() ?? '';

  const query = useQuery({
    queryKey: publicId
      ? adminPermissionKeys.detail(publicId)
      : [
          ...adminPermissionKeys.details(),
          'missing-public-id',
        ],

    queryFn: async () => {
      const permission =
        await adminPermissionsApi.getPermission(publicId);

      if (!permission) {
        throw new Error(
          `Permission "${publicId}" was not found.`,
        );
      }

      return permission;
    },

    enabled: publicId.length > 0,
  });

  return {
    permission: query.data,

    query,

    isLoading: query.isLoading,
    isFetching: query.isFetching,
    isError: query.isError,
    error: query.error,

    refetch: query.refetch,
  };
}
