/**
 * -----------------------------------------------------------------------------
 * sisiMove Admin — Financial Settlement Item Operations Hook
 * -----------------------------------------------------------------------------
 *
 * Responsibilities:
 * - Allocate Financial Settlement Items.
 * - Invalidate affected settlement queries after successful allocation.
 *
 * Architecture:
 * - API communication is delegated to AdminSettlementsApi.
 * - Mutation payloads reuse the API request contract.
 * - Query keys are reused from useAdminSettlements.
 * - Allocation rules remain controlled by the backend aggregate.
 * -----------------------------------------------------------------------------
 */

import {
  useMutation,
  useQueryClient,
} from '@tanstack/react-query';

import { adminSettlementsApi } from '../api';

import type {
  AllocateAdminSettlementItemRequest,
} from '../api';

import { adminSettlementKeys } from './useAdminSettlements';

// -----------------------------------------------------------------------------
// Mutation Variables
// -----------------------------------------------------------------------------

export interface AdminAllocateSettlementItemVariables {
  readonly settlementPublicId: string;

  readonly itemPublicId: string;

  readonly payload: AllocateAdminSettlementItemRequest;
}

// -----------------------------------------------------------------------------
// Hook
// -----------------------------------------------------------------------------

export function useAdminSettlementItemOperations() {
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
  // Allocate Settlement Item
  // ---------------------------------------------------------------------------

  const allocateMutation = useMutation({
    mutationFn: ({
      settlementPublicId,
      itemPublicId,
      payload,
    }: AdminAllocateSettlementItemVariables) =>
      adminSettlementsApi.allocateItem(
        settlementPublicId,
        itemPublicId,
        payload,
      ),

    onSuccess: invalidateSettlements,
  });

  // ---------------------------------------------------------------------------
  // Return
  // ---------------------------------------------------------------------------

  return {
    allocateSettlementItem: allocateMutation.mutate,
    allocateSettlementItemAsync: allocateMutation.mutateAsync,
    isAllocatingSettlementItem: allocateMutation.isPending,
    allocateSettlementItemError: allocateMutation.error,
    allocateSettlementItemMutation: allocateMutation,
  };
}