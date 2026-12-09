
import { useQuery } from '@tanstack/react-query';

import {
  adminMessagingApi,
} from '../api';

import type {
  AdminMessagingConversationFilters,
} from '../models/admin-messaging-conversation-filters.model';

// =============================================================================
// Query Keys
// =============================================================================

export const adminMessagingConversationKeys = {
  all: ['admin', 'messaging', 'conversations'] as const,

  lists: () =>
    [
      ...adminMessagingConversationKeys.all,
      'list',
    ] as const,

  list: (
    filters?: AdminMessagingConversationFilters,
  ) =>
    [
      ...adminMessagingConversationKeys.lists(),
      filters ?? {},
    ] as const,

  details: () =>
    [
      ...adminMessagingConversationKeys.all,
      'detail',
    ] as const,

  detail: (publicId: string) =>
    [
      ...adminMessagingConversationKeys.details(),
      publicId.trim(),
    ] as const,
};

// =============================================================================
// Query Hook
// =============================================================================

export function useAdminMessagingConversations(
  filters?: AdminMessagingConversationFilters,
) {
  const conversationsQuery = useQuery({
    queryKey:
      adminMessagingConversationKeys.list(filters),

    queryFn: () =>
      adminMessagingApi.conversations.list(filters),
  });

  return {
    conversations:
      conversationsQuery.data ?? [],

    data: conversationsQuery.data,

    query: conversationsQuery,

    isLoading: conversationsQuery.isLoading,
    isFetching: conversationsQuery.isFetching,
    isError: conversationsQuery.isError,
    error: conversationsQuery.error,

    refetch: conversationsQuery.refetch,
  };
}
