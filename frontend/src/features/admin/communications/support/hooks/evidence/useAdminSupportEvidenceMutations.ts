
/* -----------------------------------------------------------------------------
 * sisiMove — Admin Support Evidence Mutations Hook
 * -----------------------------------------------------------------------------
 *
 * React Query mutations for Support Case evidence operations.
 *
 * Responsibilities:
 *
 * - Add evidence records to support cases.
 * - Use the Admin Support API facade.
 * - Invalidate Support queries after successful mutations.
 * - Maintain consistency with the backend request contract.
 *
 * Important:
 *
 * - The backend derives the submitting member from the authenticated identity.
 * - The request requires an assetId.
 * - Evidence description is optional.
 * - Adding evidence returns the updated Support Case aggregate.
 *
 * -------------------------------------------------------------------------- */

'use client';

// =============================================================================
// Dependencies
// =============================================================================

import {
  useMutation,
  useQueryClient,
} from '@tanstack/react-query';

// =============================================================================
// API
// =============================================================================

import {
  adminSupportApiFacade,
} from '../../api/admin-support.api-facade';

// =============================================================================
// Query Keys
// =============================================================================

import {
  adminSupportQueryKeys,
} from '../../api/admin-support.query-keys';

// =============================================================================
// Mutation Variable Contracts
// =============================================================================

/**
 * Request type for adding support case evidence.
 */
type AddEvidenceRequest =
  Parameters<typeof adminSupportApiFacade.evidence.add>[1];

// =============================================================================
// Admin Support Evidence Mutations Hook
// =============================================================================

/**
 * Provides mutations for Support Case evidence management.
 *
 * @returns Support Case evidence mutation objects.
 */
export function useAdminSupportEvidenceMutations() {
  // ---------------------------------------------------------------------------
  // Query Client
  // ---------------------------------------------------------------------------

  const queryClient = useQueryClient();

  // ---------------------------------------------------------------------------
  // Cache Invalidation
  // ---------------------------------------------------------------------------

  /**
   * Invalidates Support queries after successful evidence submission.
   *
   * Refreshes the support case aggregate and associated evidence records.
   */
  const invalidateSupportQueries = () =>
    queryClient.invalidateQueries({
      queryKey: adminSupportQueryKeys.all,
    });

  // ===========================================================================
  // Add Evidence
  // ===========================================================================

  /**
   * Adds evidence to a support case.
   */
  const addEvidenceMutation = useMutation({
    mutationFn: ({
      supportCasePublicId,
      request,
    }: {
      supportCasePublicId: string;
      request: AddEvidenceRequest;
    }) =>
      adminSupportApiFacade.evidence.add(
        supportCasePublicId,
        request,
      ),

    onSuccess: invalidateSupportQueries,
  });

  // ===========================================================================
  // Return
  // ===========================================================================

  return {
    addEvidence: addEvidenceMutation,
  };
}
