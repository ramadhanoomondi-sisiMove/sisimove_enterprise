
/**
 * -----------------------------------------------------------------------------
 * sisiMove Admin — Financial Disbursement Operations Hook
 * -----------------------------------------------------------------------------
 *
 * Responsibilities:
 * - Create financial disbursements.
 * - Process financial disbursements.
 * - Complete financial disbursements.
 * - Fail financial disbursements.
 * - Cancel financial disbursements.
 * - Invalidate affected disbursement queries after successful operations.
 *
 * Architecture:
 * - API communication belongs to adminDisbursementsApi.
 * - Mutation state belongs to TanStack Query.
 * - Cache invalidation belongs to this operations hook.
 * - Backend lifecycle eligibility and authorization remain authoritative.
 * -----------------------------------------------------------------------------
 */

import {
  useMutation,
  useQueryClient,
} from '@tanstack/react-query';

import { adminDisbursementsApi } from '../api';

import { adminDisbursementKeys } from './admin-disbursement.keys';

import type {
  CancelAdminDisbursementRequest,
  CompleteAdminDisbursementRequest,
  CreateAdminDisbursementRequest,
  FailAdminDisbursementRequest,
  ProcessAdminDisbursementRequest,
} from '../models';

// =============================================================================
// Operations
// =============================================================================

export function useAdminDisbursementOperations() {
  const queryClient = useQueryClient();

  /**
   * Invalidate collection, detail and attempts queries.
   *
   * Lifecycle operations can affect the collection and the individual
   * disbursement, so the complete disbursement query hierarchy is refreshed.
   */
  const invalidateDisbursements = async () => {
    await queryClient.invalidateQueries({
      queryKey: adminDisbursementKeys.all,
    });
  };

  // ===========================================================================
  // Create
  // ===========================================================================

  const createMutation = useMutation({
    mutationFn: (request: CreateAdminDisbursementRequest) =>
      adminDisbursementsApi.create(request),

    onSuccess: invalidateDisbursements,
  });

  // ===========================================================================
  // Process
  // ===========================================================================

  const processMutation = useMutation({
    mutationFn: (request: ProcessAdminDisbursementRequest) =>
      adminDisbursementsApi.process(request),

    onSuccess: invalidateDisbursements,
  });

  // ===========================================================================
  // Complete
  // ===========================================================================

  const completeMutation = useMutation({
    mutationFn: (request: CompleteAdminDisbursementRequest) =>
      adminDisbursementsApi.complete(request),

    onSuccess: invalidateDisbursements,
  });

  // ===========================================================================
  // Fail
  // ===========================================================================

  const failMutation = useMutation({
    mutationFn: (request: FailAdminDisbursementRequest) =>
      adminDisbursementsApi.fail(request),

    onSuccess: invalidateDisbursements,
  });

  // ===========================================================================
  // Cancel
  // ===========================================================================

  const cancelMutation = useMutation({
    mutationFn: (request: CancelAdminDisbursementRequest) =>
      adminDisbursementsApi.cancel(request),

    onSuccess: invalidateDisbursements,
  });

  // ===========================================================================
  // Public API
  // ===========================================================================

  return {
    create: createMutation,

    process: processMutation,

    complete: completeMutation,

    fail: failMutation,

    cancel: cancelMutation,

    isPending:
      createMutation.isPending ||
      processMutation.isPending ||
      completeMutation.isPending ||
      failMutation.isPending ||
      cancelMutation.isPending,
  };
}
