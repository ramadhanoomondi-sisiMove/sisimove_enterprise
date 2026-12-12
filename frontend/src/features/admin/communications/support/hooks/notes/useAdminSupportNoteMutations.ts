
/* -----------------------------------------------------------------------------
 * sisiMove — Admin Support Note Mutations Hook
 * -----------------------------------------------------------------------------
 *
 * React Query mutations for Support Case note operations.
 *
 * Responsibilities:
 *
 * - Add internal notes to support cases.
 * - Use the Admin Support API facade.
 * - Invalidate Support queries after successful mutations.
 * - Maintain consistency with the backend request contract.
 *
 * Important:
 *
 * - The backend derives the note author from the authenticated identity.
 * - The request requires only the note content.
 * - Adding a note returns the updated Support Case aggregate.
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
 * Request type for adding a support case note.
 */
type AddNoteRequest =
  Parameters<typeof adminSupportApiFacade.notes.add>[1];

// =============================================================================
// Admin Support Note Mutations Hook
// =============================================================================

/**
 * Provides mutations for Support Case note management.
 *
 * @returns Support Case note mutation objects.
 */
export function useAdminSupportNoteMutations() {
  // ---------------------------------------------------------------------------
  // Query Client
  // ---------------------------------------------------------------------------

  const queryClient = useQueryClient();

  // ---------------------------------------------------------------------------
  // Cache Invalidation
  // ---------------------------------------------------------------------------

  /**
   * Invalidates Support queries after a successful note mutation.
   *
   * Refreshes the support case aggregate and its associated resources.
   */
  const invalidateSupportQueries = () =>
    queryClient.invalidateQueries({
      queryKey: adminSupportQueryKeys.all,
    });

  // ===========================================================================
  // Add Note
  // ===========================================================================

  /**
   * Adds an internal note to a support case.
   */
  const addNoteMutation = useMutation({
    mutationFn: ({
      supportCasePublicId,
      request,
    }: {
      supportCasePublicId: string;
      request: AddNoteRequest;
    }) =>
      adminSupportApiFacade.notes.add(
        supportCasePublicId,
        request,
      ),

    onSuccess: invalidateSupportQueries,
  });

  // ===========================================================================
  // Return
  // ===========================================================================

  return {
    addNote: addNoteMutation,
  };
}
