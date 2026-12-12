
/* -----------------------------------------------------------------------------
 * sisiMove — Admin Support Message Mutations Hook
 * -----------------------------------------------------------------------------
 *
 * React Query mutations for Support Case message operations.
 *
 * Responsibilities:
 *
 * - Add messages to support cases.
 * - Edit existing support case messages.
 * - Delete support case messages.
 * - Invalidate Support queries after successful mutations.
 * - Maintain consistency with the Admin Support API contracts.
 *
 * Important:
 *
 * - The backend derives the sender identity from the authenticated session.
 * - Message editing requires the updated message content.
 * - Message deletion accepts an optional deletedAt timestamp.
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
 * Request type for adding a support case message.
 */
type AddMessageRequest =
  Parameters<typeof adminSupportApiFacade.messages.add>[1];

/**
 * Request type for editing a support case message.
 */
type EditMessageRequest =
  Parameters<typeof adminSupportApiFacade.messages.edit>[2];

/**
 * Request type for deleting a support case message.
 */
type DeleteMessageRequest =
  Parameters<typeof adminSupportApiFacade.messages.delete>[2];

// =============================================================================
// Admin Support Message Mutations Hook
// =============================================================================

/**
 * Provides mutations for Support Case message management.
 *
 * @returns Support Case message mutation objects.
 */
export function useAdminSupportMessageMutations() {
  // ---------------------------------------------------------------------------
  // Query Client
  // ---------------------------------------------------------------------------

  const queryClient = useQueryClient();

  // ---------------------------------------------------------------------------
  // Cache Invalidation
  // ---------------------------------------------------------------------------

  /**
   * Invalidates Support queries after a successful message mutation.
   *
   * Refreshes support case details, message collections, and other affected
   * Support resources.
   */
  const invalidateSupportQueries = () =>
    queryClient.invalidateQueries({
      queryKey: adminSupportQueryKeys.all,
    });

  // ===========================================================================
  // Add Message
  // ===========================================================================

  /**
   * Adds a message to a support case.
   */
  const addMessageMutation = useMutation({
    mutationFn: ({
      supportCasePublicId,
      request,
    }: {
      supportCasePublicId: string;
      request: AddMessageRequest;
    }) =>
      adminSupportApiFacade.messages.add(
        supportCasePublicId,
        request,
      ),

    onSuccess: invalidateSupportQueries,
  });

  // ===========================================================================
  // Edit Message
  // ===========================================================================

  /**
   * Edits an existing support case message.
   */
  const editMessageMutation = useMutation({
    mutationFn: ({
      supportCasePublicId,
      messagePublicId,
      request,
    }: {
      supportCasePublicId: string;
      messagePublicId: string;
      request: EditMessageRequest;
    }) =>
      adminSupportApiFacade.messages.edit(
        supportCasePublicId,
        messagePublicId,
        request,
      ),

    onSuccess: invalidateSupportQueries,
  });

  // ===========================================================================
  // Delete Message
  // ===========================================================================

  /**
   * Deletes a support case message.
   */
  const deleteMessageMutation = useMutation({
    mutationFn: ({
      supportCasePublicId,
      messagePublicId,
      request,
    }: {
      supportCasePublicId: string;
      messagePublicId: string;
      request?: DeleteMessageRequest;
    }) =>
      adminSupportApiFacade.messages.delete(
        supportCasePublicId,
        messagePublicId,
        request,
      ),

    onSuccess: invalidateSupportQueries,
  });

  // ===========================================================================
  // Return
  // ===========================================================================

  return {
    // Message creation
    addMessage: addMessageMutation,

    // Message editing
    editMessage: editMessageMutation,

    // Message deletion
    deleteMessage: deleteMessageMutation,
  };
}
