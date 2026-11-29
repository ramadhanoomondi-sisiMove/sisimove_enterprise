/**
 * -----------------------------------------------------------------------------
 * sisiMove Admin — Financial Settlement Operations Hook
 * -----------------------------------------------------------------------------
 *
 * Responsibilities:
 * - Create Financial Settlements.
 * - Begin Financial Settlement processing.
 * - Complete Financial Settlements.
 * - Fail Financial Settlements.
 * - Cancel Financial Settlements.
 * - Invalidate settlement queries after successful mutations.
 *
 * Architecture:
 * - API communication is delegated to AdminSettlementsApi.
 * - Mutation payloads reuse API request contracts.
 * - Query keys are reused from useAdminSettlements.
 * - Settlement lifecycle transitions remain controlled by the backend.
 * -----------------------------------------------------------------------------
 */

import {
  useMutation,
  useQueryClient,
} from '@tanstack/react-query';

import { adminSettlementsApi } from '../api';

import type {
  CreateAdminSettlementRequest,
  ProcessAdminSettlementRequest,
  CompleteAdminSettlementRequest,
  FailAdminSettlementRequest,
  CancelAdminSettlementRequest,
} from '../api';

import { adminSettlementKeys } from './useAdminSettlements';

// -----------------------------------------------------------------------------
// Mutation Variables
// -----------------------------------------------------------------------------

export interface AdminSettlementOperationVariables<TPayload> {
  readonly publicId: string;
  readonly payload: TPayload;
}

// -----------------------------------------------------------------------------
// Hook
// -----------------------------------------------------------------------------

export function useAdminSettlementOperations() {
  const queryClient = useQueryClient();

  // ---------------------------------------------------------------------------
  // Cache Invalidation
  // ---------------------------------------------------------------------------

  const invalidateSettlements = async (): Promise<void> => {
    await queryClient.invalidateQueries({
      queryKey: adminSettlementKeys.all,
    });
  };

  // ---------------------------------------------------------------------------
  // Create Settlement
  // ---------------------------------------------------------------------------

  const createMutation = useMutation({
    mutationFn: (payload: CreateAdminSettlementRequest) =>
      adminSettlementsApi.create(payload),

    onSuccess: invalidateSettlements,
  });

  // ---------------------------------------------------------------------------
  // Process Settlement
  // ---------------------------------------------------------------------------

  const processMutation = useMutation({
    mutationFn: ({
      publicId,
      payload,
    }: AdminSettlementOperationVariables<ProcessAdminSettlementRequest>) =>
      adminSettlementsApi.process(publicId, payload),

    onSuccess: invalidateSettlements,
  });

  // ---------------------------------------------------------------------------
  // Complete Settlement
  // ---------------------------------------------------------------------------

  const completeMutation = useMutation({
    mutationFn: ({
      publicId,
      payload,
    }: AdminSettlementOperationVariables<CompleteAdminSettlementRequest>) =>
      adminSettlementsApi.complete(publicId, payload),

    onSuccess: invalidateSettlements,
  });

  // ---------------------------------------------------------------------------
  // Fail Settlement
  // ---------------------------------------------------------------------------

  const failMutation = useMutation({
    mutationFn: ({
      publicId,
      payload,
    }: AdminSettlementOperationVariables<FailAdminSettlementRequest>) =>
      adminSettlementsApi.fail(publicId, payload),

    onSuccess: invalidateSettlements,
  });

  // ---------------------------------------------------------------------------
  // Cancel Settlement
  // ---------------------------------------------------------------------------

  const cancelMutation = useMutation({
    mutationFn: ({
      publicId,
      payload,
    }: AdminSettlementOperationVariables<CancelAdminSettlementRequest>) =>
      adminSettlementsApi.cancel(publicId, payload),

    onSuccess: invalidateSettlements,
  });

  // ---------------------------------------------------------------------------
  // Return
  // ---------------------------------------------------------------------------

  return {
    // -------------------------------------------------------------------------
    // Create
    // -------------------------------------------------------------------------

    createSettlement: createMutation.mutate,
    createSettlementAsync: createMutation.mutateAsync,
    isCreatingSettlement: createMutation.isPending,
    createSettlementError: createMutation.error,
    createSettlementMutation: createMutation,

    // -------------------------------------------------------------------------
    // Process
    // -------------------------------------------------------------------------

    processSettlement: processMutation.mutate,
    processSettlementAsync: processMutation.mutateAsync,
    isProcessingSettlement: processMutation.isPending,
    processSettlementError: processMutation.error,
    processSettlementMutation: processMutation,

    // -------------------------------------------------------------------------
    // Complete
    // -------------------------------------------------------------------------

    completeSettlement: completeMutation.mutate,
    completeSettlementAsync: completeMutation.mutateAsync,
    isCompletingSettlement: completeMutation.isPending,
    completeSettlementError: completeMutation.error,
    completeSettlementMutation: completeMutation,

    // -------------------------------------------------------------------------
    // Fail
    // -------------------------------------------------------------------------

    failSettlement: failMutation.mutate,
    failSettlementAsync: failMutation.mutateAsync,
    isFailingSettlement: failMutation.isPending,
    failSettlementError: failMutation.error,
    failSettlementMutation: failMutation,

    // -------------------------------------------------------------------------
    // Cancel
    // -------------------------------------------------------------------------

    cancelSettlement: cancelMutation.mutate,
    cancelSettlementAsync: cancelMutation.mutateAsync,
    isCancellingSettlement: cancelMutation.isPending,
    cancelSettlementError: cancelMutation.error,
    cancelSettlementMutation: cancelMutation,
  };
}