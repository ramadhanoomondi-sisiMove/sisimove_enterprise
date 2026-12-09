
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
  adminMessagingMessageKeys,
} from './useAdminMessagingMessages';

import {
  AdminMessagingMessageType,
} from '../models';
// =============================================================================
// Mutation Variables
// =============================================================================

export interface AdminMessagingSendMessageVariables {
  readonly conversationPublicId: string;
  readonly payload: {
    readonly type: AdminMessagingMessageType;    readonly content?: string;
    readonly assetPublicId?: string;
  };
}

export interface AdminMessagingMessageVariables {
  readonly conversationPublicId: string;
  readonly messagePublicId: string;
}

export interface AdminMessagingEditMessageVariables
  extends AdminMessagingMessageVariables {
  readonly content: string;
}

// =============================================================================
// Hook
// =============================================================================

export function useAdminMessagingMessageOperations() {
  const queryClient = useQueryClient();

  // ===========================================================================
  // Cache Invalidation
  // ===========================================================================

  const invalidateMessages = async (
    conversationPublicId: string,
    messagePublicId?: string,
  ): Promise<void> => {
    const invalidations = [
      queryClient.invalidateQueries({
        queryKey: adminMessagingMessageKeys.all,
      }),

      queryClient.invalidateQueries({
        queryKey:
          adminMessagingConversationKeys.detail(
            conversationPublicId,
          ),
      }),

      queryClient.invalidateQueries({
        queryKey: adminMessagingConversationKeys.all,
      }),
    ];

    if (messagePublicId) {
      invalidations.push(
        queryClient.invalidateQueries({
          queryKey:
            adminMessagingMessageKeys.detail(
              messagePublicId,
            ),
        }),
      );
    }

    await Promise.all(invalidations);
  };

  // ===========================================================================
  // Send Message
  // ===========================================================================

  const sendMutation = useMutation({
    mutationFn: ({
      conversationPublicId,
      payload,
    }: AdminMessagingSendMessageVariables) =>
      adminMessagingApi.messages.send(
        conversationPublicId,
        payload,
      ),

    onSuccess: (_message, variables) =>
      invalidateMessages(
        variables.conversationPublicId,
      ),
  });

  // ===========================================================================
  // Edit Message
  // ===========================================================================

  const editMutation = useMutation({
    mutationFn: ({
      conversationPublicId,
      messagePublicId,
      content,
    }: AdminMessagingEditMessageVariables) =>
      adminMessagingApi.messages.edit(
        conversationPublicId,
        messagePublicId,
        { content },
      ),

    onSuccess: (_message, variables) =>
      invalidateMessages(
        variables.conversationPublicId,
        variables.messagePublicId,
      ),
  });

  // ===========================================================================
  // Delete Message
  // ===========================================================================

  const deleteMutation = useMutation({
    mutationFn: ({
      conversationPublicId,
      messagePublicId,
    }: AdminMessagingMessageVariables) =>
      adminMessagingApi.messages.delete(
        conversationPublicId,
        messagePublicId,
      ),

    onSuccess: (_message, variables) =>
      invalidateMessages(
        variables.conversationPublicId,
        variables.messagePublicId,
      ),
  });

  // ===========================================================================
  // Moderate Message
  // ===========================================================================

  const moderateMutation = useMutation({
    mutationFn: ({
      conversationPublicId,
      messagePublicId,
    }: AdminMessagingMessageVariables) =>
      adminMessagingApi.messages.moderate(
        conversationPublicId,
        messagePublicId,
      ),

    onSuccess: (_message, variables) =>
      invalidateMessages(
        variables.conversationPublicId,
        variables.messagePublicId,
      ),
  });

  // ===========================================================================
  // Return
  // ===========================================================================

  return {
    // Send
    sendMessage: sendMutation.mutate,
    sendMessageAsync: sendMutation.mutateAsync,
    isSendingMessage: sendMutation.isPending,
    sendMessageError: sendMutation.error,
    sendMessageMutation: sendMutation,

    // Edit
    editMessage: editMutation.mutate,
    editMessageAsync: editMutation.mutateAsync,
    isEditingMessage: editMutation.isPending,
    editMessageError: editMutation.error,
    editMessageMutation: editMutation,

    // Delete
    deleteMessage: deleteMutation.mutate,
    deleteMessageAsync: deleteMutation.mutateAsync,
    isDeletingMessage: deleteMutation.isPending,
    deleteMessageError: deleteMutation.error,
    deleteMessageMutation: deleteMutation,

    // Moderate
    moderateMessage: moderateMutation.mutate,
    moderateMessageAsync: moderateMutation.mutateAsync,
    isModeratingMessage: moderateMutation.isPending,
    moderateMessageError: moderateMutation.error,
    moderateMessageMutation: moderateMutation,
  };
}
