
// -----------------------------------------------------------------------------
// Path: src/features/provider/journey-management/hooks/useProviderJourneyMessageOperations.ts
// -----------------------------------------------------------------------------
//
// sisiMove — Provider Journey Message Operations Hook
//
// Responsibilities:
// - send a message to a conversation;
// - edit an existing message;
// - delete a message;
// - moderate a message;
// - invalidate affected message and conversation queries after
//   successful operations.
//
// -----------------------------------------------------------------------------

'use client';

import {
  useMutation,
  useQueryClient,
} from '@tanstack/react-query';

import {
  journeyManagementMessagesApi,
} from '../api/journey-management-messages.api';

import type {
  SendProviderJourneyMessageRequest,
  EditProviderJourneyMessageRequest,
} from '../api/journey-management-messages.api';

import type {
  ProviderJourneyMessage,
} from '../models/provider-journey-message.model';

import {
  PROVIDER_JOURNEY_MESSAGES_QUERY_KEY,
} from './useProviderJourneyMessages';

import {
  PROVIDER_JOURNEY_MESSAGE_QUERY_KEY,
} from './useProviderJourneyMessage';

import {
  PROVIDER_JOURNEY_CONVERSATIONS_QUERY_KEY,
} from './useProviderJourneyConversations';

// =============================================================================
// Operation Variables
// =============================================================================

export interface SendProviderJourneyMessageVariables {
  readonly conversationPublicId: string;
  readonly request: SendProviderJourneyMessageRequest;
}

export interface EditProviderJourneyMessageVariables {
  readonly conversationPublicId: string;
  readonly messagePublicId: string;
  readonly request: EditProviderJourneyMessageRequest;
}

export interface ProviderJourneyMessageIdentityVariables {
  readonly conversationPublicId: string;
  readonly messagePublicId: string;
}

// =============================================================================
// Hook
// =============================================================================

export function useProviderJourneyMessageOperations() {
  const queryClient = useQueryClient();

  // ---------------------------------------------------------------------------
  // Send Message
  // ---------------------------------------------------------------------------

  const sendMessageMutation = useMutation<
    ProviderJourneyMessage,
    Error,
    SendProviderJourneyMessageVariables
  >({
    mutationFn: ({ conversationPublicId, request }) =>
      journeyManagementMessagesApi.sendMessage(
        conversationPublicId,
        request,
      ),

    onSuccess: async () => {
      await Promise.all([
        queryClient.invalidateQueries({
          queryKey: PROVIDER_JOURNEY_MESSAGES_QUERY_KEY,
        }),

        queryClient.invalidateQueries({
          queryKey: PROVIDER_JOURNEY_CONVERSATIONS_QUERY_KEY,
        }),
      ]);
    },
  });

  // ---------------------------------------------------------------------------
  // Edit Message
  // ---------------------------------------------------------------------------

  const editMessageMutation = useMutation<
    ProviderJourneyMessage,
    Error,
    EditProviderJourneyMessageVariables
  >({
    mutationFn: ({
      conversationPublicId,
      messagePublicId,
      request,
    }) =>
      journeyManagementMessagesApi.editMessage(
        conversationPublicId,
        messagePublicId,
        request,
      ),

    onSuccess: async (_message, variables) => {
      await Promise.all([
        queryClient.invalidateQueries({
          queryKey: PROVIDER_JOURNEY_MESSAGES_QUERY_KEY,
        }),

        queryClient.invalidateQueries({
          queryKey: [
            ...PROVIDER_JOURNEY_MESSAGE_QUERY_KEY,
            variables.messagePublicId,
          ],
        }),
      ]);
    },
  });

  // ---------------------------------------------------------------------------
  // Delete Message
  // ---------------------------------------------------------------------------

  const deleteMessageMutation = useMutation<
    ProviderJourneyMessage,
    Error,
    ProviderJourneyMessageIdentityVariables
  >({
    mutationFn: ({
      conversationPublicId,
      messagePublicId,
    }) =>
      journeyManagementMessagesApi.deleteMessage(
        conversationPublicId,
        messagePublicId,
      ),

    onSuccess: async (_message, variables) => {
      await Promise.all([
        queryClient.invalidateQueries({
          queryKey: PROVIDER_JOURNEY_MESSAGES_QUERY_KEY,
        }),

        queryClient.invalidateQueries({
          queryKey: [
            ...PROVIDER_JOURNEY_MESSAGE_QUERY_KEY,
            variables.messagePublicId,
          ],
        }),
      ]);
    },
  });

  // ---------------------------------------------------------------------------
  // Moderate Message
  // ---------------------------------------------------------------------------

  const moderateMessageMutation = useMutation<
    ProviderJourneyMessage,
    Error,
    ProviderJourneyMessageIdentityVariables
  >({
    mutationFn: ({
      conversationPublicId,
      messagePublicId,
    }) =>
      journeyManagementMessagesApi.moderateMessage(
        conversationPublicId,
        messagePublicId,
      ),

    onSuccess: async (_message, variables) => {
      await Promise.all([
        queryClient.invalidateQueries({
          queryKey: PROVIDER_JOURNEY_MESSAGES_QUERY_KEY,
        }),

        queryClient.invalidateQueries({
          queryKey: [
            ...PROVIDER_JOURNEY_MESSAGE_QUERY_KEY,
            variables.messagePublicId,
          ],
        }),
      ]);
    },
  });

  // ---------------------------------------------------------------------------
  // Public API
  // ---------------------------------------------------------------------------

  return {
    sendMessage: sendMessageMutation.mutate,
    sendMessageAsync: sendMessageMutation.mutateAsync,
    isSending: sendMessageMutation.isPending,
    sendMessageError: sendMessageMutation.error,

    editMessage: editMessageMutation.mutate,
    editMessageAsync: editMessageMutation.mutateAsync,
    isEditing: editMessageMutation.isPending,
    editMessageError: editMessageMutation.error,

    deleteMessage: deleteMessageMutation.mutate,
    deleteMessageAsync: deleteMessageMutation.mutateAsync,
    isDeleting: deleteMessageMutation.isPending,
    deleteMessageError: deleteMessageMutation.error,

    moderateMessage: moderateMessageMutation.mutate,
    moderateMessageAsync: moderateMessageMutation.mutateAsync,
    isModerating: moderateMessageMutation.isPending,
    moderateMessageError: moderateMessageMutation.error,

    isOperating:
      sendMessageMutation.isPending ||
      editMessageMutation.isPending ||
      deleteMessageMutation.isPending ||
      moderateMessageMutation.isPending,
  };
}

export default useProviderJourneyMessageOperations;
