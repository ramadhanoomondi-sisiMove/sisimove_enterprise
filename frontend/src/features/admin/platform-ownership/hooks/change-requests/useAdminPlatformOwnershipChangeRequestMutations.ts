
'use client';

import {
  useMutation,
  useQueryClient,
} from '@tanstack/react-query';

import {
  adminPlatformOwnershipApiFacade,
  adminPlatformOwnershipQueryKeys,
} from '../../api';

import type {
  AdminPlatformOwnershipChangeRequestPayload,
  AdminPlatformOwnershipRejectRequest,
  AdminPlatformOwnershipCancelRequest,
} from '../../types';

// =============================================================================
// Mutation Variables
// =============================================================================

export interface AdminPlatformOwnershipChangeRequestMutationVariables {
  payload: AdminPlatformOwnershipChangeRequestPayload;
}

export interface AdminPlatformOwnershipChangeRequestIdVariables {
  publicId: string;
}

export interface AdminPlatformOwnershipRejectMutationVariables
  extends AdminPlatformOwnershipChangeRequestIdVariables {
  payload: AdminPlatformOwnershipRejectRequest;
}

export interface AdminPlatformOwnershipCancelMutationVariables
  extends AdminPlatformOwnershipChangeRequestIdVariables {
  payload: AdminPlatformOwnershipCancelRequest;
}

// =============================================================================
// Hook
// =============================================================================

/**
 * Provides mutations for the ownership change request lifecycle.
 *
 * Successful mutations invalidate the complete ownership query hierarchy
 * so owner, status, request and audit data can be refreshed consistently.
 *
 * Ownership transfer completion is intentionally excluded because the
 * backend does not currently expose a transfer-completion operation.
 */
export function useAdminPlatformOwnershipChangeRequestMutations() {
  const queryClient = useQueryClient();

  /**
   * Invalidate all ownership-related queries.
   */
  const invalidateOwnershipQueries = () =>
    queryClient.invalidateQueries({
      queryKey: adminPlatformOwnershipQueryKeys.all,
    });

  // ---------------------------------------------------------------------------
  // Request ownership change
  // ---------------------------------------------------------------------------

  const requestOwnershipChangeMutation = useMutation({
    mutationFn: ({
      payload,
    }: AdminPlatformOwnershipChangeRequestMutationVariables) =>
      adminPlatformOwnershipApiFacade.requestOwnershipChange(payload),

    onSuccess: invalidateOwnershipQueries,
  });

  // ---------------------------------------------------------------------------
  // Approve change request
  // ---------------------------------------------------------------------------

  const approveChangeRequestMutation = useMutation({
    mutationFn: ({
      publicId,
    }: AdminPlatformOwnershipChangeRequestIdVariables) =>
      adminPlatformOwnershipApiFacade.approveChangeRequest(publicId),

    onSuccess: invalidateOwnershipQueries,
  });

  // ---------------------------------------------------------------------------
  // Reject change request
  // ---------------------------------------------------------------------------

  const rejectChangeRequestMutation = useMutation({
    mutationFn: ({
      publicId,
      payload,
    }: AdminPlatformOwnershipRejectMutationVariables) =>
      adminPlatformOwnershipApiFacade.rejectChangeRequest(
        publicId,
        payload,
      ),

    onSuccess: invalidateOwnershipQueries,
  });

  // ---------------------------------------------------------------------------
  // Cancel change request
  // ---------------------------------------------------------------------------

  const cancelChangeRequestMutation = useMutation({
    mutationFn: ({
      publicId,
      payload,
    }: AdminPlatformOwnershipCancelMutationVariables) =>
      adminPlatformOwnershipApiFacade.cancelChangeRequest(
        publicId,
        payload,
      ),

    onSuccess: invalidateOwnershipQueries,
  });

  return {
    requestOwnershipChangeMutation,
    approveChangeRequestMutation,
    rejectChangeRequestMutation,
    cancelChangeRequestMutation,

    isRequestingOwnershipChange:
      requestOwnershipChangeMutation.isPending,

    isApprovingChangeRequest:
      approveChangeRequestMutation.isPending,

    isRejectingChangeRequest:
      rejectChangeRequestMutation.isPending,

    isCancellingChangeRequest:
      cancelChangeRequestMutation.isPending,
  };
}
