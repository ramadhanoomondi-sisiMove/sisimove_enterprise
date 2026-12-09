
import {
  useMutation,
  useQueryClient,
} from '@tanstack/react-query';

import {
  adminMessagingApi,
} from '../api';

import {
  adminMessagingConversationKeys,
} from './useAdminMessagingConversations';

import {
  adminMessagingParticipantKeys,
} from './useAdminMessagingParticipants';

import type {
  CreateAdminMessagingConversationRequest,
} from '../api/admin-messaging-conversations.api';

// =============================================================================
// Mutation Variables
// =============================================================================

export interface AdminCreateMessagingConversationVariables {
  readonly payload: CreateAdminMessagingConversationRequest;
}

export interface AdminMessagingConversationVariables {
  readonly conversationPublicId: string;
}

// =============================================================================
// Hook
// =============================================================================

export function useAdminMessagingConversationOperations() {
  const queryClient = useQueryClient();

  // ===========================================================================
  // Cache Invalidation
  // ===========================================================================

  const invalidateConversations = async (
    conversationPublicId?: string,
  ): Promise<void> => {
    await Promise.all([
      queryClient.invalidateQueries({
        queryKey: adminMessagingConversationKeys.all,
      }),

      ...(conversationPublicId
        ? [
            queryClient.invalidateQueries({
              queryKey:
                adminMessagingConversationKeys.detail(
                  conversationPublicId,
                ),
            }),

            queryClient.invalidateQueries({
              queryKey:
                adminMessagingParticipantKeys.list(
                  conversationPublicId,
                ),
            }),
          ]
        : []),
    ]);
  };

  // ===========================================================================
  // Create Conversation
  // ===========================================================================

  const createMutation = useMutation({
    mutationFn: ({
      payload,
    }: AdminCreateMessagingConversationVariables) =>
      adminMessagingApi.conversations.create(payload),

    onSuccess: () =>
      invalidateConversations(),
  });

  // ===========================================================================
  // Close Conversation
  // ===========================================================================

  const closeMutation = useMutation({
    mutationFn: ({
      conversationPublicId,
    }: AdminMessagingConversationVariables) =>
      adminMessagingApi.conversations.close(
        conversationPublicId,
      ),

    onSuccess: (_conversation, variables) =>
      invalidateConversations(
        variables.conversationPublicId,
      ),
  });

  // ===========================================================================
  // Return
  // ===========================================================================

  return {
    // -------------------------------------------------------------------------
    // Create
    // -------------------------------------------------------------------------

    createConversation: createMutation.mutate,
    createConversationAsync: createMutation.mutateAsync,
    isCreatingConversation: createMutation.isPending,
    createConversationError: createMutation.error,
    createConversationMutation: createMutation,

    // -------------------------------------------------------------------------
    // Close
    // -------------------------------------------------------------------------

    closeConversation: closeMutation.mutate,
    closeConversationAsync: closeMutation.mutateAsync,
    isClosingConversation: closeMutation.isPending,
    closeConversationError: closeMutation.error,
    closeConversationMutation: closeMutation,
  };
}
