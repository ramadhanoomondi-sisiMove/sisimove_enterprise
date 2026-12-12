
/* -----------------------------------------------------------------------------
 * sisiMove — Admin Support Participant Mutations Hook
 * -----------------------------------------------------------------------------
 *
 * React Query mutations for Support Case participant operations.
 *
 * Responsibilities:
 *
 * - Add participants to support cases.
 * - Remove participants from support cases.
 * - Invalidate Support queries after successful mutations.
 * - Keep participant mutations consistent with the API contracts.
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
 * Request type for adding a participant.
 */
type AddParticipantRequest =
  Parameters<typeof adminSupportApiFacade.participants.add>[1];

/**
 * Request type for removing a participant.
 */
type RemoveParticipantRequest =
  Parameters<typeof adminSupportApiFacade.participants.remove>[2];

// =============================================================================
// Admin Support Participant Mutations Hook
// =============================================================================

/**
 * Provides mutations for Support Case participant management.
 *
 * @returns Participant mutation objects.
 */
export function useAdminSupportParticipantMutations() {
  // ---------------------------------------------------------------------------
  // Query Client
  // ---------------------------------------------------------------------------

  const queryClient = useQueryClient();

  // ---------------------------------------------------------------------------
  // Cache Invalidation
  // ---------------------------------------------------------------------------

  /**
   * Invalidates Support queries after a successful participant mutation.
   *
   * This refreshes the case aggregate and its participant collection.
   */
  const invalidateSupportQueries = () =>
    queryClient.invalidateQueries({
      queryKey: adminSupportQueryKeys.all,
    });

  // ===========================================================================
  // Add Participant
  // ===========================================================================

  /**
   * Adds a participant to a support case.
   */
  const addParticipantMutation = useMutation({
    mutationFn: ({
      supportCasePublicId,
      request,
    }: {
      supportCasePublicId: string;
      request: AddParticipantRequest;
    }) =>
      adminSupportApiFacade.participants.add(
        supportCasePublicId,
        request,
      ),

    onSuccess: invalidateSupportQueries,
  });

  // ===========================================================================
  // Remove Participant
  // ===========================================================================

  /**
   * Removes a participant from a support case.
   */
  const removeParticipantMutation = useMutation({
    mutationFn: ({
      supportCasePublicId,
      participantPublicId,
      request,
    }: {
      supportCasePublicId: string;
      participantPublicId: string;
      request?: RemoveParticipantRequest;
    }) =>
      adminSupportApiFacade.participants.remove(
        supportCasePublicId,
        participantPublicId,
        request,
      ),

    onSuccess: invalidateSupportQueries,
  });

  // ===========================================================================
  // Return
  // ===========================================================================

  return {
    addParticipant: addParticipantMutation,
    removeParticipant: removeParticipantMutation,
  };
}
