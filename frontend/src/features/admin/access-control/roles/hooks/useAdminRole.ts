import { useQuery } from '@tanstack/react-query';

import { adminRolesApi } from '../api';

import {
  adminRoleKeys,
} from './useAdminRoles';

// =============================================================================
// Query Hook
// =============================================================================

export function useAdminRole(
  rolePublicId: string | undefined,
) {
  const publicId = rolePublicId?.trim() ?? '';

  const query = useQuery({
    queryKey: publicId
      ? adminRoleKeys.detail(publicId)
      : [
          ...adminRoleKeys.details(),
          'missing-public-id',
        ],

    queryFn: async () => {
      const role =
        await adminRolesApi.getByPublicId(publicId);

      if (!role) {
        throw new Error(
          `Role "${publicId}" was not found.`,
        );
      }

      return role;
    },

    enabled: publicId.length > 0,
  });

  return {
    role: query.data,

    query,

    isLoading: query.isLoading,
    isFetching: query.isFetching,
    isError: query.isError,
    error: query.error,

    refetch: query.refetch,
  };
}