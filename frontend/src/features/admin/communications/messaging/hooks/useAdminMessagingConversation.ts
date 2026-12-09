
import { useQuery } from '@tanstack/react-query';

import {
  adminMessagingApi,
} from '../api';

import {
  adminMessagingConversationKeys,
} from './useAdminMessagingConversations';

// =============================================================================
// Query Hook
// =============================================================================

export function useAdminMessagingConversation(
  conversationPublicId: string | undefined,
) {
  const publicId =
    conversationPublicId?.trim() ?? '';

  const query = useQuery({
    queryKey: publicId
      ? adminMessagingConversationKeys.detail(
          publicId,
        )
      : [
          ...adminMessagingConversationKeys.details(),
          'missing-public-id',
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

      return conversation;
    },

    enabled: publicId.length > 0,
  });

  return {
    conversation: query.data,

    data: query.data,

    query,

    isLoading: query.isLoading,
    isFetching: query.isFetching,
    isError: query.isError,
    error: query.error,

    refetch: query.refetch,
  };
}
