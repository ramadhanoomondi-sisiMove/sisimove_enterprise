
'use client';

import {
  useQuery,
  type UseQueryOptions,
} from '@tanstack/react-query';

import {
  journeyManagementConversationsApi,
} from '../api/journey-management-conversations.api';

import type {
  ProviderJourneyConversation,
} from '../models/provider-journey-conversation.model';

// =============================================================================
// Query Key
// =============================================================================

export const PROVIDER_JOURNEY_CONVERSATION_QUERY_KEY = [
  'provider',
  'journey-management',
  'conversation',
] as const;

// =============================================================================
// Options
// =============================================================================

type ProviderJourneyConversationQueryKey = readonly [
  ...typeof PROVIDER_JOURNEY_CONVERSATION_QUERY_KEY,
  string,
];

export type UseProviderJourneyConversationOptions = Omit<
  UseQueryOptions<
    ProviderJourneyConversation | null,
    Error,
    ProviderJourneyConversation | null,
    ProviderJourneyConversationQueryKey
  >,
  'queryKey' | 'queryFn'
>;

// =============================================================================
// Hook
// =============================================================================

export function useProviderJourneyConversation(
  conversationPublicId: string,
  options?: UseProviderJourneyConversationOptions,
) {
  const normalizedConversationPublicId = conversationPublicId.trim();

  const query = useQuery<
    ProviderJourneyConversation | null,
    Error,
    ProviderJourneyConversation | null,
    ProviderJourneyConversationQueryKey
  >({
    queryKey: [
      ...PROVIDER_JOURNEY_CONVERSATION_QUERY_KEY,
      normalizedConversationPublicId,
    ],

    queryFn: () =>
      journeyManagementConversationsApi.getConversation(
        normalizedConversationPublicId,
      ),

    ...options,

    enabled:
      normalizedConversationPublicId.length > 0 &&
      (options?.enabled ?? true),
  });

  return {
    conversation: query.data ?? null,

    isLoading: query.isLoading,
    isFetching: query.isFetching,
    isError: query.isError,
    isSuccess: query.isSuccess,
    isPending: query.isPending,

    error: query.error,

    refetch: query.refetch,
  };
}

// =============================================================================
// Default Export
// =============================================================================

export default useProviderJourneyConversation;
