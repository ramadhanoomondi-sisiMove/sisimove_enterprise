
// =============================================================================
// sisiMove Admin — Recovery Operations Hook
// =============================================================================
//
// Responsibilities:
// - Create a Recovery.
// - Complete a Recovery.
// - Cancel a Recovery.
// - Expire a Recovery.
// - Invalidate Recovery queries after successful mutations.
//
// Architecture:
// - API communication is delegated to adminRecoveriesApi.
// - Mutation payloads reuse existing operation models.
// - Query keys are reused from useAdminRecoveries.
// - Backend owns authorization and lifecycle decisions.
// - No frontend permission checks are performed.
//
// =============================================================================

import {
  useMutation,
  useQueryClient,
} from '@tanstack/react-query';

import { adminRecoveriesApi } from '../api';

import {
  adminRecoveryKeys,
} from './useAdminRecoveries';

import type {
  AdminCreateRecoveryRequest,
  AdminCompleteRecoveryRequest,
  AdminCancelRecoveryRequest,
  AdminExpireRecoveryRequest,
} from '../models/admin-recovery-operations.model';

// =============================================================================
// Mutation Variables
// =============================================================================

export interface AdminCreateRecoveryVariables {
  readonly payload: AdminCreateRecoveryRequest;
}

export interface AdminCompleteRecoveryVariables {
  readonly recoveryPublicId: string;

  readonly payload: AdminCompleteRecoveryRequest;
}

export interface AdminCancelRecoveryVariables {
  readonly recoveryPublicId: string;

  readonly payload: AdminCancelRecoveryRequest;
}

export interface AdminExpireRecoveryVariables {
  readonly recoveryPublicId: string;

  readonly payload: AdminExpireRecoveryRequest;
}

// =============================================================================
// Hook
// =============================================================================

export function useAdminRecoveryOperations() {
  const queryClient = useQueryClient();

  // ===========================================================================
  // Cache Invalidation
  // ===========================================================================

  const invalidateRecoveries = async (): Promise<void> => {
    await queryClient.invalidateQueries({
      queryKey: adminRecoveryKeys.all,
    });
  };

  // ===========================================================================
  // Create Recovery
  // ===========================================================================

  const createMutation = useMutation({
    mutationFn: ({
      payload,
    }: AdminCreateRecoveryVariables) =>
      adminRecoveriesApi.createRecovery(payload),

    onSuccess: invalidateRecoveries,
  });

  // ===========================================================================
  // Complete Recovery
  // ===========================================================================

  const completeMutation = useMutation({
    mutationFn: ({
      recoveryPublicId,
      payload,
    }: AdminCompleteRecoveryVariables) =>
      adminRecoveriesApi.completeRecovery(
        recoveryPublicId,
        payload,
      ),

    onSuccess: invalidateRecoveries,
  });

  // ===========================================================================
  // Cancel Recovery
  // ===========================================================================

  const cancelMutation = useMutation({
    mutationFn: ({
      recoveryPublicId,
      payload,
    }: AdminCancelRecoveryVariables) =>
      adminRecoveriesApi.cancelRecovery(
        recoveryPublicId,
        payload,
      ),

    onSuccess: invalidateRecoveries,
  });

  // ===========================================================================
  // Expire Recovery
  // ===========================================================================

  const expireMutation = useMutation({
    mutationFn: ({
      recoveryPublicId,
      payload,
    }: AdminExpireRecoveryVariables) =>
      adminRecoveriesApi.expireRecovery(
        recoveryPublicId,
        payload,
      ),

    onSuccess: invalidateRecoveries,
  });

  // ===========================================================================
  // Return
  // ===========================================================================

  return {
    // -------------------------------------------------------------------------
    // Create
    // -------------------------------------------------------------------------

    createRecovery: createMutation.mutate,
    createRecoveryAsync: createMutation.mutateAsync,
    isCreatingRecovery: createMutation.isPending,
    createRecoveryError: createMutation.error,
    createRecoveryMutation: createMutation,

    // -------------------------------------------------------------------------
    // Complete
    // -------------------------------------------------------------------------

    completeRecovery: completeMutation.mutate,
    completeRecoveryAsync: completeMutation.mutateAsync,
    isCompletingRecovery: completeMutation.isPending,
    completeRecoveryError: completeMutation.error,
    completeRecoveryMutation: completeMutation,

    // -------------------------------------------------------------------------
    // Cancel
    // -------------------------------------------------------------------------

    cancelRecovery: cancelMutation.mutate,
    cancelRecoveryAsync: cancelMutation.mutateAsync,
    isCancellingRecovery: cancelMutation.isPending,
    cancelRecoveryError: cancelMutation.error,
    cancelRecoveryMutation: cancelMutation,

    // -------------------------------------------------------------------------
    // Expire
    // -------------------------------------------------------------------------

    expireRecovery: expireMutation.mutate,
    expireRecoveryAsync: expireMutation.mutateAsync,
    isExpiringRecovery: expireMutation.isPending,
    expireRecoveryError: expireMutation.error,
    expireRecoveryMutation: expireMutation,
  };
}
