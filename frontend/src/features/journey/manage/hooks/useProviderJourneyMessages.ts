
// -----------------------------------------------------------------------------
// Path: src/features/provider/journey-management/hooks/useProviderJourneyMessages.ts
// -----------------------------------------------------------------------------
//
// sisiMove — Provider Journey Messages Hook
//
// Responsibilities:
// - retrieve messages using supported Messaging filters;
// - expose message collection query state;
// - support React Query configuration and refetching.
//
// -----------------------------------------------------------------------------

'use client';

import {
  useQuery,
} from '@tanstack/react-query';

import type {
  UseQueryOptions,
} from '@tanstack/react-query';

import {
  journeyManagementMessagesApi,
} from '../api/journey-management-messages.api';

import type {
  ProviderJourneyMessagesQuery,
} from '../api/journey-management-messages.api';

import type {
  ProviderJourneyMessageCollection,
} from '../models/provider-journey-message.model';

// =============================================================================
// Query Key
// =============================================================================

export const PROVIDER_JOURNEY_MESSAGES_QUERY_KEY = [
  'provider',
  'journey-management',
  'messages',
] as const;

// =============================================================================
// Hook Options
// =============================================================================

export type UseProviderJourneyMessagesOptions = Omit<
  UseQueryOptions<
    ProviderJourneyMessageCollection,
    Error,
    ProviderJourneyMessageCollection,
    readonly [
      ...typeof PROVIDER_JOURNEY_MESSAGES_QUERY_KEY,
      ProviderJourneyMessagesQuery,
    ]
  >,
  'queryKey' | 'queryFn'
>;

// =============================================================================
// Hook
// =============================================================================

export function useProviderJourneyMessages(
  filters: ProviderJourneyMessagesQuery = {},
  options?: UseProviderJourneyMessagesOptions,
) {
  const queryKey = [
    ...PROVIDER_JOURNEY_MESSAGES_QUERY_KEY,
    filters,
  ] as const;

  const query = useQuery<
    ProviderJourneyMessageCollection,
    Error,
    ProviderJourneyMessageCollection,
    typeof queryKey
  >({
    queryKey,

    queryFn: () =>
      journeyManagementMessagesApi.getMessages(filters),

    ...options,
  });

  return {
    messages: query.data ?? [],

    isLoading: query.isLoading,
    isFetching: query.isFetching,
    isError: query.isError,
    isSuccess: query.isSuccess,
    isPending: query.isPending,

    error: query.error,

    refetch: query.refetch,
  };
}
