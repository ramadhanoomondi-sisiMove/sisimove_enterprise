import {
  useMutation,
  useQueryClient,
} from '@tanstack/react-query';

import { adminRolesApi } from '../api';

import {
  adminRoleKeys,
} from './useAdminRoles';

import type {
  AdminRoleCreateRequest,
} from '../models/admin-role-create.model';

// =============================================================================
// Mutation Variables
// =============================================================================

export interface AdminCreateRoleVariables {
  readonly payload: AdminRoleCreateRequest;
}

export interface AdminRoleVariables {
  readonly rolePublicId: string;
}

// =============================================================================
// Hook
// =============================================================================

export function useAdminRoleOperations() {
  const queryClient = useQueryClient();

  // ===========================================================================
  // Cache Invalidation
  // ===========================================================================

  const invalidateRoles = async (
    rolePublicId?: string,
  ): Promise<void> => {
    await Promise.all([
      queryClient.invalidateQueries({
        queryKey: adminRoleKeys.all,
      }),

      ...(rolePublicId
        ? [
            queryClient.invalidateQueries({
              queryKey: adminRoleKeys.detail(
                rolePublicId,
              ),
            }),
          ]
        : []),
    ]);
  };

  // ===========================================================================
  // Create Role
  // ===========================================================================

  const createMutation = useMutation({
    mutationFn: ({
      payload,
    }: AdminCreateRoleVariables) =>
      adminRolesApi.create(payload),

    onSuccess: () =>
      invalidateRoles(),
  });

  // ===========================================================================
  // Activate Role
  // ===========================================================================

  const activateMutation = useMutation({
    mutationFn: ({
      rolePublicId,
    }: AdminRoleVariables) =>
      adminRolesApi.activate(rolePublicId),

    onSuccess: (_role, variables) =>
      invalidateRoles(variables.rolePublicId),
  });

  // ===========================================================================
  // Deactivate Role
  // ===========================================================================

  const deactivateMutation = useMutation({
    mutationFn: ({
      rolePublicId,
    }: AdminRoleVariables) =>
      adminRolesApi.deactivate(rolePublicId),

    onSuccess: (_role, variables) =>
      invalidateRoles(variables.rolePublicId),
  });

  // ===========================================================================
  // Return
  // ===========================================================================

  return {
    // -------------------------------------------------------------------------
    // Create
    // -------------------------------------------------------------------------

    createRole: createMutation.mutate,
    createRoleAsync: createMutation.mutateAsync,
    isCreatingRole: createMutation.isPending,
    createRoleError: createMutation.error,
    createRoleMutation: createMutation,

    // -------------------------------------------------------------------------
    // Activate
    // -------------------------------------------------------------------------

    activateRole: activateMutation.mutate,
    activateRoleAsync: activateMutation.mutateAsync,
    isActivatingRole: activateMutation.isPending,
    activateRoleError: activateMutation.error,
    activateRoleMutation: activateMutation,

    // -------------------------------------------------------------------------
    // Deactivate
    // -------------------------------------------------------------------------

    deactivateRole: deactivateMutation.mutate,
    deactivateRoleAsync: deactivateMutation.mutateAsync,
    isDeactivatingRole: deactivateMutation.isPending,
    deactivateRoleError: deactivateMutation.error,
    deactivateRoleMutation: deactivateMutation,
  };
}