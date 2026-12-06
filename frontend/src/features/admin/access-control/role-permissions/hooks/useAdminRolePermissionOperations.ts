import {
  useMutation,
  useQueryClient,
} from '@tanstack/react-query';

import { adminRolePermissionsApi } from '../api';

import {
  adminRolePermissionKeys,
} from './useAdminRolePermissions';

import type {
  AdminRolePermissionAssignRequest,
} from '../models/admin-role-permission-assign.model';

import type {
  AdminRolePermissionRevokeRequest,
} from '../models/admin-role-permission-revoke.model';

// =============================================================================
// Mutation Variables
// =============================================================================

export interface AdminAssignRolePermissionVariables {
  readonly payload: AdminRolePermissionAssignRequest;
}

export interface AdminRevokeRolePermissionVariables {
  readonly rolePermissionPublicId: string;
  readonly payload?: AdminRolePermissionRevokeRequest;
}

// =============================================================================
// Hook
// =============================================================================

export function useAdminRolePermissionOperations() {
  const queryClient = useQueryClient();

  // ===========================================================================
  // Cache Invalidation
  // ===========================================================================

  const invalidateRolePermissions = async (
    rolePermissionPublicId?: string,
  ): Promise<void> => {
    await Promise.all([
      queryClient.invalidateQueries({
        queryKey: adminRolePermissionKeys.all,
      }),

      ...(rolePermissionPublicId
        ? [
            queryClient.invalidateQueries({
              queryKey: adminRolePermissionKeys.detail(
                rolePermissionPublicId,
              ),
            }),
          ]
        : []),
    ]);
  };

  // ===========================================================================
  // Assign Permission
  // ===========================================================================

  const assignMutation = useMutation({
    mutationFn: ({
      payload,
    }: AdminAssignRolePermissionVariables) =>
      adminRolePermissionsApi.assign(payload),

    onSuccess: (rolePermission) =>
      invalidateRolePermissions(rolePermission.publicId),
  });

  // ===========================================================================
  // Revoke Permission
  // ===========================================================================

  const revokeMutation = useMutation({
    mutationFn: ({
      rolePermissionPublicId,
      payload,
    }: AdminRevokeRolePermissionVariables) =>
      adminRolePermissionsApi.revoke(
        rolePermissionPublicId,
        payload,
      ),

    onSuccess: (_rolePermission, variables) =>
      invalidateRolePermissions(
        variables.rolePermissionPublicId,
      ),
  });

  // ===========================================================================
  // Return
  // ===========================================================================

  return {
    // -------------------------------------------------------------------------
    // Assign
    // -------------------------------------------------------------------------

    assignRolePermission: assignMutation.mutate,
    assignRolePermissionAsync: assignMutation.mutateAsync,
    isAssigningRolePermission: assignMutation.isPending,
    assignRolePermissionError: assignMutation.error,
    assignRolePermissionMutation: assignMutation,

    // -------------------------------------------------------------------------
    // Revoke
    // -------------------------------------------------------------------------

    revokeRolePermission: revokeMutation.mutate,
    revokeRolePermissionAsync: revokeMutation.mutateAsync,
    isRevokingRolePermission: revokeMutation.isPending,
    revokeRolePermissionError: revokeMutation.error,
    revokeRolePermissionMutation: revokeMutation,
  };
}