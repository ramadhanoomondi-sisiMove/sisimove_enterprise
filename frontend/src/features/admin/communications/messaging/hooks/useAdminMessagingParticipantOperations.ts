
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

// =============================================================================
// Mutation Variables
// =============================================================================

export interface AdminMessagingParticipantVariables {
  readonly conversationPublicId: string;
  readonly participantPublicId: string;
}

export interface AdminAddMessagingParticipantVariables {
  readonly conversationPublicId: string;
  readonly payload: {
    readonly memberPublicId: string;
    readonly role: 'PROVIDER' | 'PASSENGER';
  };
}

// =============================================================================
// Hook
// =============================================================================

export function useAdminMessagingParticipantOperations() {
  const queryClient = useQueryClient();

  // ===========================================================================
  // Cache Invalidation
  // ===========================================================================

  const invalidateParticipants = async (
    conversationPublicId: string,
  ): Promise<void> => {
    await Promise.all([
      queryClient.invalidateQueries({
        queryKey:
          adminMessagingConversationKeys.detail(
            conversationPublicId,
          ),
      }),

      queryClient.invalidateQueries({
        queryKey:
          adminMessagingConversationKeys.all,
      }),

      queryClient.invalidateQueries({
        queryKey:
          adminMessagingParticipantKeys.list(
            conversationPublicId,
          ),
      }),
    ]);
  };

  // ===========================================================================
  // Add Participant
  // ===========================================================================

  const addMutation = useMutation({
    mutationFn: ({
      conversationPublicId,
      payload,
    }: AdminAddMessagingParticipantVariables) =>
      adminMessagingApi.conversations.addParticipant(
        conversationPublicId,
        payload,
      ),

    onSuccess: (_conversation, variables) =>
      invalidateParticipants(
        variables.conversationPublicId,
      ),
  });

  // ===========================================================================
  // Leave Conversation
  // ===========================================================================

  const leaveMutation = useMutation({
    mutationFn: ({
      conversationPublicId,
      participantPublicId,
    }: AdminMessagingParticipantVariables) =>
      adminMessagingApi.conversations.leaveParticipant(
        conversationPublicId,
        participantPublicId,
      ),

    onSuccess: (_conversation, variables) =>
      invalidateParticipants(
        variables.conversationPublicId,
      ),
  });

  // ===========================================================================
  // Remove Participant
  // ===========================================================================

  const removeMutation = useMutation({
    mutationFn: ({
      conversationPublicId,
      participantPublicId,
    }: AdminMessagingParticipantVariables) =>
      adminMessagingApi.conversations.removeParticipant(
        conversationPublicId,
        participantPublicId,
      ),

    onSuccess: (_conversation, variables) =>
      invalidateParticipants(
        variables.conversationPublicId,
      ),
  });

  // ===========================================================================
  // Mark Participant As Read
  // ===========================================================================

  const markReadMutation = useMutation({
    mutationFn: ({
      conversationPublicId,
      participantPublicId,
    }: AdminMessagingParticipantVariables) =>
      adminMessagingApi.conversations.markParticipantRead(
        conversationPublicId,
        participantPublicId,
      ),

    onSuccess: (_conversation, variables) =>
      invalidateParticipants(
        variables.conversationPublicId,
      ),
  });

  // ===========================================================================
  // Return
  // ===========================================================================

  return {
    // Add
    addParticipant: addMutation.mutate,
    addParticipantAsync: addMutation.mutateAsync,
    isAddingParticipant: addMutation.isPending,
    addParticipantError: addMutation.error,
    addParticipantMutation: addMutation,

    // Leave
    leaveConversation: leaveMutation.mutate,
    leaveConversationAsync: leaveMutation.mutateAsync,
    isLeavingConversation: leaveMutation.isPending,
    leaveConversationError: leaveMutation.error,
    leaveConversationMutation: leaveMutation,

    // Remove
    removeParticipant: removeMutation.mutate,
    removeParticipantAsync: removeMutation.mutateAsync,
    isRemovingParticipant: removeMutation.isPending,
    removeParticipantError: removeMutation.error,
    removeParticipantMutation: removeMutation,

    // Mark Read
    markParticipantRead: markReadMutation.mutate,
    markParticipantReadAsync: markReadMutation.mutateAsync,
    isMarkingParticipantRead: markReadMutation.isPending,
    markParticipantReadError: markReadMutation.error,
    markParticipantReadMutation: markReadMutation,
  };
}
