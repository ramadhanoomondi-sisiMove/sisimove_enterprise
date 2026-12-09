
import { useQuery } from '@tanstack/react-query';

import {
  adminMessagingApi,
} from '../api';

import {
  adminMessagingConversationKeys,
} from './useAdminMessagingConversations';

// =============================================================================
// Query Keys
// =============================================================================

export const adminMessagingParticipantKeys = {
  all: [
    'admin',
    'messaging',
    'participants',
  ] as const,

  lists: () =>
    [
      ...adminMessagingParticipantKeys.all,
      'list',
    ] as const,

  list: (conversationPublicId: string) =>
    [
      ...adminMessagingParticipantKeys.lists(),
      conversationPublicId.trim(),
    ] as const,

  details: () =>
    [
      ...adminMessagingParticipantKeys.all,
      'detail',
    ] as const,

  detail: (
    conversationPublicId: string,
    participantPublicId: string,
  ) =>
    [
      ...adminMessagingParticipantKeys.details(),
      conversationPublicId.trim(),
      participantPublicId.trim(),
    ] as const,
};

// =============================================================================
// Query Hook
// =============================================================================

export function useAdminMessagingParticipants(
  conversationPublicId: string | undefined,
) {
  const publicId =
    conversationPublicId?.trim() ?? '';

  const participantsQuery = useQuery({
    queryKey: publicId
      ? adminMessagingParticipantKeys.list(publicId)
      : [
          ...adminMessagingParticipantKeys.lists(),
          'missing-conversation-public-id',
        ],

    queryFn: async () => {
      const conversation =
        await adminMessagingApi.conversations.getById(
          publicId,
        );

      if (!conversation) {
        throw new Error(
          `Conversation "${publicId}" was not found.`,
        );
      }

      return conversation.participants ?? [];
    },

    enabled: publicId.length > 0,
  });

  return {
    participants:
      participantsQuery.data ?? [],

    data: participantsQuery.data,

    query: participantsQuery,

    isLoading: participantsQuery.isLoading,
    isFetching: participantsQuery.isFetching,
    isError: participantsQuery.isError,
    error: participantsQuery.error,

    refetch: participantsQuery.refetch,
  };
}
