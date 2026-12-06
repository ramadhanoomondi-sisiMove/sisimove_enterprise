
import {
  useMutation,
  useQueryClient,
} from '@tanstack/react-query';

import { adminPermissionsApi } from '../api';

import {
  adminPermissionKeys,
} from './useAdminPermissions';

import type {
  AdminPermissionCreateRequest,
  AdminPermissionActivateRequest,
  AdminPermissionDeactivateRequest,
} from '../models/admin-permission-create.model';

// =============================================================================
// Mutation Variables
// =============================================================================

export interface AdminCreatePermissionVariables {
  readonly payload: AdminPermissionCreateRequest;
}

export interface AdminPermissionVariables {
  readonly permissionPublicId: string;
  readonly payload: AdminPermissionActivateRequest;
}

export interface AdminDeactivatePermissionVariables {
  readonly permissionPublicId: string;
  readonly payload: AdminPermissionDeactivateRequest;
}

// =============================================================================
// Hook
// =============================================================================

export function useAdminPermissionOperations() {
  const queryClient = useQueryClient();

  // ===========================================================================
  // Cache Invalidation
  // ===========================================================================

  const invalidatePermissions = async (
    permissionPublicId?: string,
  ): Promise<void> => {
    await Promise.all([
      queryClient.invalidateQueries({
        queryKey: adminPermissionKeys.all,
      }),

      ...(permissionPublicId
        ? [
            queryClient.invalidateQueries({
              queryKey: adminPermissionKeys.detail(
                permissionPublicId,
              ),
            }),
          ]
        : []),
    ]);
  };

  // ===========================================================================
  // Create Permission
  // ===========================================================================

  const createMutation = useMutation({
    mutationFn: ({
      payload,
    }: AdminCreatePermissionVariables) =>
      adminPermissionsApi.createPermission(payload),

    onSuccess: () =>
      invalidatePermissions(),
  });

  // ===========================================================================
  // Activate Permission
  // ===========================================================================

  const activateMutation = useMutation({
    mutationFn: ({
      permissionPublicId,
      payload,
    }: AdminPermissionVariables) =>
      adminPermissionsApi.activatePermission(
        permissionPublicId,
        payload,
      ),

    onSuccess: (_permission, variables) =>
      invalidatePermissions(variables.permissionPublicId),
  });

  // ===========================================================================
  // Deactivate Permission
  // ===========================================================================

  const deactivateMutation = useMutation({
    mutationFn: ({
      permissionPublicId,
      payload,
    }: AdminDeactivatePermissionVariables) =>
      adminPermissionsApi.deactivatePermission(
        permissionPublicId,
        payload,
      ),

    onSuccess: (_permission, variables) =>
      invalidatePermissions(variables.permissionPublicId),
  });

  // ===========================================================================
  // Return
  // ===========================================================================

  return {
    // -------------------------------------------------------------------------
    // Create
    // -------------------------------------------------------------------------

    createPermission: createMutation.mutate,
    createPermissionAsync: createMutation.mutateAsync,
    isCreatingPermission: createMutation.isPending,
    createPermissionError: createMutation.error,
    createPermissionMutation: createMutation,

    // -------------------------------------------------------------------------
    // Activate
    // -------------------------------------------------------------------------

    activatePermission: activateMutation.mutate,
    activatePermissionAsync: activateMutation.mutateAsync,
    isActivatingPermission: activateMutation.isPending,
    activatePermissionError: activateMutation.error,
    activatePermissionMutation: activateMutation,

    // -------------------------------------------------------------------------
    // Deactivate
    // -------------------------------------------------------------------------

    deactivatePermission: deactivateMutation.mutate,
    deactivatePermissionAsync: deactivateMutation.mutateAsync,
    isDeactivatingPermission: deactivateMutation.isPending,
    deactivatePermissionError: deactivateMutation.error,
    deactivatePermissionMutation: deactivateMutation,
  };
}
