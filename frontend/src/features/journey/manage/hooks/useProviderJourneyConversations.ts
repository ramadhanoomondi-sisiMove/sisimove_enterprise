
'use client';

import {
  useQuery,
  type UseQueryOptions,
} from '@tanstack/react-query';

import {
  journeyManagementConversationsApi,
} from '../api/journey-management-conversations.api';

import type {
  ProviderJourneyConversationCollection,
} from '../models/provider-journey-conversation.model';

// =============================================================================
// Query Key
// =============================================================================

export const PROVIDER_JOURNEY_CONVERSATIONS_QUERY_KEY = [
  'provider',
  'journey-management',
  'conversations',
] as const;

// =============================================================================
// Options
// =============================================================================

type ProviderJourneyConversationsQueryKey = readonly [
  ...typeof PROVIDER_JOURNEY_CONVERSATIONS_QUERY_KEY,
  string,
];

export type UseProviderJourneyConversationsOptions = Omit<
  UseQueryOptions<
    ProviderJourneyConversationCollection,
    Error,
    ProviderJourneyConversationCollection,
    ProviderJourneyConversationsQueryKey
  >,
  'queryKey' | 'queryFn'
>;

// =============================================================================
// Hook
// =============================================================================

/**
 * Retrieves Messaging Conversations associated with a Journey.
 *
 * Conversation identity remains independent of Journey identity.
 * The Journey public identifier is used only to retrieve its conversations.
 */
export function useProviderJourneyConversations(
  journeyPublicId: string,
  options?: UseProviderJourneyConversationsOptions,
) {
  const normalizedJourneyPublicId = journeyPublicId.trim();

  const query = useQuery<
    ProviderJourneyConversationCollection,
    Error,
    ProviderJourneyConversationCollection,
    ProviderJourneyConversationsQueryKey
  >({
    queryKey: [
      ...PROVIDER_JOURNEY_CONVERSATIONS_QUERY_KEY,
      normalizedJourneyPublicId,
    ],

    queryFn: () =>
      journeyManagementConversationsApi.getConversationsByJourney(
        normalizedJourneyPublicId,
      ),

    ...options,

    enabled:
      normalizedJourneyPublicId.length > 0 &&
      (options?.enabled ?? true),
  });

  return {
    conversations: query.data ?? [],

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

export default useProviderJourneyConversations;
