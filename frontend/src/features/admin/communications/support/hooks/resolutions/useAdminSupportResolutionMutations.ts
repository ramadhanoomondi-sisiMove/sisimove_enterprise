
/* -----------------------------------------------------------------------------
 * sisiMove — Admin Support Resolution Mutations Hook
 * -----------------------------------------------------------------------------
 *
 * React Query mutation hook for Support Case Resolution records.
 *
 * Responsibilities:
 *
 * - Create a resolution for a specific support case.
 * - Use the shared Support API facade.
 * - Invalidate Support queries after successful resolution creation.
 * - Expose mutation state to consuming components.
 *
 * -----------------------------------------------------------------------------
 */

'use client';

// =============================================================================
// Dependencies
// =============================================================================

import { useMutation, useQueryClient } from '@tanstack/react-query';

import { adminSupportApiFacade } from '@/features/admin/communications/support/api';

import { adminSupportQueryKeys } from '@/features/admin/communications/support/api';

// =============================================================================
// Request Types
// =============================================================================

/**
 * Request payload accepted by the resolution creation API.
 *
 * The request type is derived directly from the API facade to keep
 * the hook aligned with the API adapter contract.
 */
export type CreateAdminSupportResolutionRequest = Parameters<
  typeof adminSupportApiFacade.resolutions.create
>[1];

// =============================================================================
// Hook
// =============================================================================

/**
 * Provides the mutation for creating a support case resolution.
 *
 * @returns Resolution creation mutation.
 */
export function useAdminSupportResolutionMutations() {
  // ---------------------------------------------------------------------------
  // Dependencies
  // ---------------------------------------------------------------------------

  const queryClient = useQueryClient();

  // ---------------------------------------------------------------------------
  // Create Resolution Mutation
  // ---------------------------------------------------------------------------

  const createResolutionMutation = useMutation({
    mutationFn: ({
      supportCasePublicId,
      request,
    }: {
      supportCasePublicId: string;
      request: CreateAdminSupportResolutionRequest;
    }) =>
      adminSupportApiFacade.resolutions.create(
        supportCasePublicId,
        request,
      ),

    onSuccess: async (_resolution, variables) => {
      // Invalidate all Support queries so case details, resolution data,
      // and related Support views can refresh from the backend.
      await queryClient.invalidateQueries({
        queryKey: adminSupportQueryKeys.all,
      });

      // Explicitly invalidate the resolution query for this case.
      await queryClient.invalidateQueries({
        queryKey: adminSupportQueryKeys.resolutions.byCase(
          variables.supportCasePublicId,
        ),
      });
    },
  });

  // ---------------------------------------------------------------------------
  // Public Hook API
  // ---------------------------------------------------------------------------

  return {
    createResolution: createResolutionMutation.mutate,

    createResolutionAsync: createResolutionMutation.mutateAsync,

    isCreatingResolution: createResolutionMutation.isPending,

    isCreateResolutionError: createResolutionMutation.isError,

    createResolutionError: createResolutionMutation.error,

    isCreateResolutionSuccess: createResolutionMutation.isSuccess,

    createdResolution: createResolutionMutation.data,

    resetCreateResolution: createResolutionMutation.reset,
  };
}
