
import {
  useMemo,
} from 'react';

import {
  AdminMessagingOverviewMapper,
} from '../mappers';

import {
  useAdminMessagingConversations,
} from './useAdminMessagingConversations';

import {
  useAdminMessagingMessages,
} from './useAdminMessagingMessages';

// =============================================================================
// Stable Empty Values
// =============================================================================

const EMPTY_CONVERSATIONS = [] as const;
const EMPTY_MESSAGES = [] as const;

// =============================================================================
// Hook
// =============================================================================

export function useAdminMessagingOverview() {
  const conversationsQuery =
    useAdminMessagingConversations();

  const messagesQuery =
    useAdminMessagingMessages();

  const conversations =
    conversationsQuery.conversations ??
    EMPTY_CONVERSATIONS;

  const messages =
    messagesQuery.messages ??
    EMPTY_MESSAGES;

  const overview = useMemo(
    () =>
      AdminMessagingOverviewMapper.toModel(
        [...conversations],
        [...messages],
      ),
    [conversations, messages],
  );

  return {
    overview,
    data: overview,

    conversations,
    messages,

    isLoading:
      conversationsQuery.isLoading ||
      messagesQuery.isLoading,

    isFetching:
      conversationsQuery.isFetching ||
      messagesQuery.isFetching,

    isError:
      conversationsQuery.isError ||
      messagesQuery.isError,

    error:
      conversationsQuery.error ??
      messagesQuery.error,

    refetch: async () => {
      const results = await Promise.all([
        conversationsQuery.refetch(),
        messagesQuery.refetch(),
      ]);

      return results;
    },
  };
}
