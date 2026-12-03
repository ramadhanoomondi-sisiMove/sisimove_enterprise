
// -----------------------------------------------------------------------------
// sisiMove Admin — Authentication Operations Hook
// -----------------------------------------------------------------------------
//
// Responsibilities:
// - Lock an Authentication.
// - Unlock an Authentication.
// - Disable an Authentication.
// - Change an Authentication password.
// - Invalidate Authentication queries after successful mutations.
//
// Architecture:
// - API communication is delegated to adminAuthenticationsApi.
// - Mutation payloads reuse the existing operation models.
// - Query keys are reused from useAdminAuthentications.
// - Backend owns authorization and lifecycle decisions.
// - No frontend permission checks are performed.
//
// -----------------------------------------------------------------------------

import {
  useMutation,
  useQueryClient,
} from '@tanstack/react-query';

import { adminAuthenticationsApi } from '../api';

import {
  adminAuthenticationKeys,
} from './useAdminAuthentications';

import type {
  AdminLockAuthenticationRequest,
  AdminDisableAuthenticationRequest,
  AdminChangeAuthenticationPasswordRequest,
} from '../models/admin-authentication-operations.model';

// =============================================================================
// Mutation Variables
// =============================================================================

export interface AdminLockAuthenticationVariables {
  readonly publicId: string;
  readonly payload: AdminLockAuthenticationRequest;
}

export interface AdminUnlockAuthenticationVariables {
  readonly publicId: string;
}

export interface AdminDisableAuthenticationVariables {
  readonly publicId: string;
  readonly payload?: AdminDisableAuthenticationRequest;
}

export interface AdminChangeAuthenticationPasswordVariables {
  readonly publicId: string;
  readonly payload: AdminChangeAuthenticationPasswordRequest;
}

// =============================================================================
// Hook
// =============================================================================

export function useAdminAuthenticationOperations() {
  const queryClient = useQueryClient();

  // ===========================================================================
  // Cache Invalidation
  // ===========================================================================

  const invalidateAuthentications = async (): Promise<void> => {
    await queryClient.invalidateQueries({
      queryKey: adminAuthenticationKeys.all,
    });
  };

  // ===========================================================================
  // Lock Authentication
  // ===========================================================================

  const lockMutation = useMutation({
    mutationFn: ({
      publicId,
      payload,
    }: AdminLockAuthenticationVariables) =>
      adminAuthenticationsApi.lock(publicId, payload),

    onSuccess: invalidateAuthentications,
  });

  // ===========================================================================
  // Unlock Authentication
  // ===========================================================================

  const unlockMutation = useMutation({
    mutationFn: ({
      publicId,
    }: AdminUnlockAuthenticationVariables) =>
      adminAuthenticationsApi.unlock(publicId),

    onSuccess: invalidateAuthentications,
  });

  // ===========================================================================
  // Disable Authentication
  // ===========================================================================

  const disableMutation = useMutation({
    mutationFn: ({
      publicId,
      payload = {},
    }: AdminDisableAuthenticationVariables) =>
      adminAuthenticationsApi.disable(publicId, payload),

    onSuccess: invalidateAuthentications,
  });

  // ===========================================================================
  // Change Authentication Password
  // ===========================================================================

  const changePasswordMutation = useMutation({
    mutationFn: ({
      publicId,
      payload,
    }: AdminChangeAuthenticationPasswordVariables) =>
      adminAuthenticationsApi.changePassword(publicId, payload),

    onSuccess: invalidateAuthentications,
  });

  // ===========================================================================
  // Return
  // ===========================================================================

  return {
    // -------------------------------------------------------------------------
    // Lock
    // -------------------------------------------------------------------------

    lockAuthentication: lockMutation.mutate,
    lockAuthenticationAsync: lockMutation.mutateAsync,
    isLockingAuthentication: lockMutation.isPending,
    lockAuthenticationError: lockMutation.error,
    lockAuthenticationMutation: lockMutation,

    // -------------------------------------------------------------------------
    // Unlock
    // -------------------------------------------------------------------------

    unlockAuthentication: unlockMutation.mutate,
    unlockAuthenticationAsync: unlockMutation.mutateAsync,
    isUnlockingAuthentication: unlockMutation.isPending,
    unlockAuthenticationError: unlockMutation.error,
    unlockAuthenticationMutation: unlockMutation,

    // -------------------------------------------------------------------------
    // Disable
    // -------------------------------------------------------------------------

    disableAuthentication: disableMutation.mutate,
    disableAuthenticationAsync: disableMutation.mutateAsync,
    isDisablingAuthentication: disableMutation.isPending,
    disableAuthenticationError: disableMutation.error,
    disableAuthenticationMutation: disableMutation,

    // -------------------------------------------------------------------------
    // Change Password
    // -------------------------------------------------------------------------

    changeAuthenticationPassword: changePasswordMutation.mutate,
    changeAuthenticationPasswordAsync: changePasswordMutation.mutateAsync,
    isChangingAuthenticationPassword: changePasswordMutation.isPending,
    changeAuthenticationPasswordError: changePasswordMutation.error,
    changeAuthenticationPasswordMutation: changePasswordMutation,
  };
}
