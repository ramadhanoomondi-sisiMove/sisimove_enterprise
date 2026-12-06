
// -----------------------------------------------------------------------------
// sisiMove Admin — Identity Operations Hook
// -----------------------------------------------------------------------------
//
// Responsibilities:
// - Activate an Identity.
// - Suspend an Identity.
// - Close an Identity.
// - Change Identity email.
// - Change Identity phone number.
// - Invalidate Identity queries after successful mutations.
//
// Architecture:
// - API communication is delegated to adminIdentitiesApi.
// - Mutation payloads reuse existing operation models.
// - Query keys are reused from useAdminIdentities.
// - Backend owns authorization and lifecycle decisions.
// - No frontend permission checks are performed.
//
// -----------------------------------------------------------------------------

import {
  useMutation,
  useQueryClient,
} from '@tanstack/react-query';

import { adminIdentitiesApi } from '../api';

import {
  adminIdentityKeys,
} from './useAdminIdentities';

import type {
  AdminIdentityChangeEmailRequest,
  AdminIdentityChangePhoneNumberRequest,
} from '../models/admin-identity-operations.model';

// =============================================================================
// Mutation Variables
// =============================================================================

export interface AdminIdentityVariables {
  readonly identityPublicId: string;
}

export interface AdminChangeIdentityEmailVariables
  extends AdminIdentityVariables {
  readonly payload: AdminIdentityChangeEmailRequest;
}

export interface AdminChangeIdentityPhoneNumberVariables
  extends AdminIdentityVariables {
  readonly payload: AdminIdentityChangePhoneNumberRequest;
}

// =============================================================================
// Hook
// =============================================================================

export function useAdminIdentityOperations() {
  const queryClient = useQueryClient();

  // ===========================================================================
  // Cache Invalidation
  // ===========================================================================

  const invalidateIdentities = async (
    identityPublicId?: string,
  ): Promise<void> => {
    await Promise.all([
      queryClient.invalidateQueries({
        queryKey: adminIdentityKeys.all,
      }),

      ...(identityPublicId
        ? [
            queryClient.invalidateQueries({
              queryKey: adminIdentityKeys.detail(
                identityPublicId,
              ),
            }),
          ]
        : []),
    ]);
  };

  // ===========================================================================
  // Activate Identity
  // ===========================================================================

  const activateMutation = useMutation({
    mutationFn: ({
      identityPublicId,
    }: AdminIdentityVariables) =>
      adminIdentitiesApi.activateIdentity(identityPublicId),

    onSuccess: (_identity, variables) =>
      invalidateIdentities(variables.identityPublicId),
  });

  // ===========================================================================
  // Suspend Identity
  // ===========================================================================

  const suspendMutation = useMutation({
    mutationFn: ({
      identityPublicId,
    }: AdminIdentityVariables) =>
      adminIdentitiesApi.suspendIdentity(identityPublicId),

    onSuccess: (_identity, variables) =>
      invalidateIdentities(variables.identityPublicId),
  });

  // ===========================================================================
  // Close Identity
  // ===========================================================================

  const closeMutation = useMutation({
    mutationFn: ({
      identityPublicId,
    }: AdminIdentityVariables) =>
      adminIdentitiesApi.closeIdentity(identityPublicId),

    onSuccess: (_identity, variables) =>
      invalidateIdentities(variables.identityPublicId),
  });

  // ===========================================================================
  // Change Email
  // ===========================================================================

  const changeEmailMutation = useMutation({
    mutationFn: ({
      identityPublicId,
      payload,
    }: AdminChangeIdentityEmailVariables) =>
      adminIdentitiesApi.changeIdentityEmail(
        identityPublicId,
        payload,
      ),

    onSuccess: (_identity, variables) =>
      invalidateIdentities(variables.identityPublicId),
  });

  // ===========================================================================
  // Change Phone Number
  // ===========================================================================

  const changePhoneNumberMutation = useMutation({
    mutationFn: ({
      identityPublicId,
      payload,
    }: AdminChangeIdentityPhoneNumberVariables) =>
      adminIdentitiesApi.changeIdentityPhoneNumber(
        identityPublicId,
        payload,
      ),

    onSuccess: (_identity, variables) =>
      invalidateIdentities(variables.identityPublicId),
  });

  // ===========================================================================
  // Return
  // ===========================================================================

  return {
    // -------------------------------------------------------------------------
    // Activate
    // -------------------------------------------------------------------------

    activateIdentity: activateMutation.mutate,
    activateIdentityAsync: activateMutation.mutateAsync,
    isActivatingIdentity: activateMutation.isPending,
    activateIdentityError: activateMutation.error,
    activateIdentityMutation: activateMutation,

    // -------------------------------------------------------------------------
    // Suspend
    // -------------------------------------------------------------------------

    suspendIdentity: suspendMutation.mutate,
    suspendIdentityAsync: suspendMutation.mutateAsync,
    isSuspendingIdentity: suspendMutation.isPending,
    suspendIdentityError: suspendMutation.error,
    suspendIdentityMutation: suspendMutation,

    // -------------------------------------------------------------------------
    // Close
    // -------------------------------------------------------------------------

    closeIdentity: closeMutation.mutate,
    closeIdentityAsync: closeMutation.mutateAsync,
    isClosingIdentity: closeMutation.isPending,
    closeIdentityError: closeMutation.error,
    closeIdentityMutation: closeMutation,

    // -------------------------------------------------------------------------
    // Change Email
    // -------------------------------------------------------------------------

    changeIdentityEmail: changeEmailMutation.mutate,
    changeIdentityEmailAsync: changeEmailMutation.mutateAsync,
    isChangingIdentityEmail: changeEmailMutation.isPending,
    changeIdentityEmailError: changeEmailMutation.error,
    changeIdentityEmailMutation: changeEmailMutation,

    // -------------------------------------------------------------------------
    // Change Phone Number
    // -------------------------------------------------------------------------

    changeIdentityPhoneNumber: changePhoneNumberMutation.mutate,
    changeIdentityPhoneNumberAsync:
      changePhoneNumberMutation.mutateAsync,
    isChangingIdentityPhoneNumber:
      changePhoneNumberMutation.isPending,
    changeIdentityPhoneNumberError:
      changePhoneNumberMutation.error,
    changeIdentityPhoneNumberMutation:
      changePhoneNumberMutation,
  };
}
