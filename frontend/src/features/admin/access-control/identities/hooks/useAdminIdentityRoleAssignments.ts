
// -----------------------------------------------------------------------------
// sisiMove Admin — Identity Role Assignments Hook
// -----------------------------------------------------------------------------
//
// Responsibilities:
// - Retrieve an Identity's role assignments.
// - Assign a Role to an Identity.
// - Revoke an Identity role assignment.
// - Invalidate related Identity queries after successful mutations.
//
// Architecture:
// - API communication is delegated to adminIdentitiesApi.
// - Mutation payloads reuse existing role operation models.
// - Query keys are shared with useAdminIdentities.
// - Backend owns role assignment authorization and policy.
// - No frontend permission checks are performed.
//
// IMPORTANT:
// An IdentityRole assignment is not the Role aggregate.
// Role names and permissions are not returned by these endpoints.
//
// -----------------------------------------------------------------------------

import {
  useMutation,
  useQuery,
  useQueryClient,
} from '@tanstack/react-query';

import { adminIdentitiesApi } from '../api';

import {
  adminIdentityKeys,
} from './useAdminIdentities';

import type {
  AdminIdentityAssignRoleRequest,
  AdminIdentityRevokeRoleRequest,
} from '../models/admin-identity-role-operations.model';

// =============================================================================
// Mutation Variables
// =============================================================================

export interface AdminAssignIdentityRoleVariables {
  readonly identityPublicId: string;

  readonly payload: AdminIdentityAssignRoleRequest;
}

export interface AdminRevokeIdentityRoleVariables {
  readonly identityPublicId: string;

  readonly rolePublicId: string;

  readonly payload: AdminIdentityRevokeRoleRequest;
}

// =============================================================================
// Hook
// =============================================================================

export function useAdminIdentityRoleAssignments(
  identityPublicId: string | undefined,
) {
  const queryClient = useQueryClient();

  const publicId = identityPublicId?.trim() ?? '';

  // ===========================================================================
  // Role Assignment Query
  // ===========================================================================

  const rolesQuery = useQuery({
    queryKey: publicId
      ? adminIdentityKeys.roleAssignments(publicId)
      : [
          ...adminIdentityKeys.all,
          'roles',
          'missing-public-id',
        ],

    queryFn: () =>
      adminIdentitiesApi.getIdentityRoles(publicId),

    enabled: publicId.length > 0,
  });

  // ===========================================================================
  // Cache Invalidation
  // ===========================================================================

  const invalidateRoleAssignments = async (
    targetIdentityPublicId: string,
  ): Promise<void> => {
    await Promise.all([
      queryClient.invalidateQueries({
        queryKey: adminIdentityKeys.all,
      }),

      queryClient.invalidateQueries({
        queryKey: adminIdentityKeys.detail(
          targetIdentityPublicId,
        ),
      }),

      queryClient.invalidateQueries({
        queryKey: adminIdentityKeys.roleAssignments(
          targetIdentityPublicId,
        ),
      }),
    ]);
  };

  // ===========================================================================
  // Assign Role
  // ===========================================================================

  const assignMutation = useMutation({
    mutationFn: ({
      identityPublicId: targetIdentityPublicId,
      payload,
    }: AdminAssignIdentityRoleVariables) =>
      adminIdentitiesApi.assignIdentityRole(
        targetIdentityPublicId,
        payload,
      ),

    onSuccess: (_assignment, variables) =>
      invalidateRoleAssignments(variables.identityPublicId),
  });

  // ===========================================================================
  // Revoke Role
  // ===========================================================================

  const revokeMutation = useMutation({
    mutationFn: ({
      identityPublicId: targetIdentityPublicId,
      rolePublicId,
      payload,
    }: AdminRevokeIdentityRoleVariables) =>
      adminIdentitiesApi.revokeIdentityRole(
        targetIdentityPublicId,
        rolePublicId,
        payload,
      ),

    onSuccess: (_identity, variables) =>
      invalidateRoleAssignments(variables.identityPublicId),
  });

  // ===========================================================================
  // Return
  // ===========================================================================

  return {
    // -------------------------------------------------------------------------
    // Role Assignments Query
    // -------------------------------------------------------------------------

    roleAssignments: rolesQuery.data ?? [],

    rolesQuery,

    isLoadingRoles: rolesQuery.isLoading,
    isFetchingRoles: rolesQuery.isFetching,
    isRolesError: rolesQuery.isError,
    rolesError: rolesQuery.error,

    refetchRoles: rolesQuery.refetch,

    // -------------------------------------------------------------------------
    // Assign Role
    // -------------------------------------------------------------------------

    assignIdentityRole: assignMutation.mutate,
    assignIdentityRoleAsync: assignMutation.mutateAsync,
    isAssigningIdentityRole: assignMutation.isPending,
    assignIdentityRoleError: assignMutation.error,
    assignIdentityRoleMutation: assignMutation,

    // -------------------------------------------------------------------------
    // Revoke Role
    // -------------------------------------------------------------------------

    revokeIdentityRole: revokeMutation.mutate,
    revokeIdentityRoleAsync: revokeMutation.mutateAsync,
    isRevokingIdentityRole: revokeMutation.isPending,
    revokeIdentityRoleError: revokeMutation.error,
    revokeIdentityRoleMutation: revokeMutation,
  };
}
