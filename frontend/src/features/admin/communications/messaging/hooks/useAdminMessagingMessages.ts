
import { useQuery } from '@tanstack/react-query';

import {
  adminMessagingApi,
} from '../api';

import type {
  AdminMessagingMessageFilters,
} from '../models/admin-messaging-message-filters.model';

// =============================================================================
// Query Keys
// =============================================================================

export const adminMessagingMessageKeys = {
  all: [
    'admin',
    'messaging',
    'messages',
  ] as const,

  lists: () =>
    [
      ...adminMessagingMessageKeys.all,
      'list',
    ] as const,

  list: (
    filters?: AdminMessagingMessageFilters,
  ) =>
    [
      ...adminMessagingMessageKeys.lists(),
      filters ?? {},
    ] as const,

  details: () =>
    [
      ...adminMessagingMessageKeys.all,
      'detail',
    ] as const,

  detail: (publicId: string) =>
    [
      ...adminMessagingMessageKeys.details(),
      publicId.trim(),
    ] as const,
};

// =============================================================================
// Query Hook
// =============================================================================

export function useAdminMessagingMessages(
  filters?: AdminMessagingMessageFilters,
) {
  const messagesQuery = useQuery({
    queryKey:
      adminMessagingMessageKeys.list(filters),

    queryFn: () =>
      adminMessagingApi.messages.list(filters),
  });

  return {
    messages:
      messagesQuery.data ?? [],

    data: messagesQuery.data,

    query: messagesQuery,

    isLoading: messagesQuery.isLoading,
    isFetching: messagesQuery.isFetching,
    isError: messagesQuery.isError,
    error: messagesQuery.error,

    refetch: messagesQuery.refetch,
  };
}
