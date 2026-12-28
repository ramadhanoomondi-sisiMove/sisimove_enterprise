
// -----------------------------------------------------------------------------
// Path: src/features/provider/journey-management/hooks/useProviderJourneyMessage.ts
// -----------------------------------------------------------------------------
//
// sisiMove — Provider Journey Message Hook
//
// Responsibilities:
// - retrieve one Messaging Message by its public identifier;
// - expose message detail query state;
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
  ProviderJourneyMessage,
} from '../models/provider-journey-message.model';

// =============================================================================
// Query Key
// =============================================================================

export const PROVIDER_JOURNEY_MESSAGE_QUERY_KEY = [
  'provider',
  'journey-management',
  'message',
] as const;

// =============================================================================
// Hook Options
// =============================================================================

export type UseProviderJourneyMessageOptions = Omit<
  UseQueryOptions<
    ProviderJourneyMessage | null,
    Error,
    ProviderJourneyMessage | null,
    readonly [
      ...typeof PROVIDER_JOURNEY_MESSAGE_QUERY_KEY,
      string,
    ]
  >,
  'queryKey' | 'queryFn'
>;

// =============================================================================
// Hook
// =============================================================================

export function useProviderJourneyMessage(
  messagePublicId: string,
  options?: UseProviderJourneyMessageOptions,
) {
  const normalizedMessagePublicId = messagePublicId.trim();

  const queryKey = [
    ...PROVIDER_JOURNEY_MESSAGE_QUERY_KEY,
    normalizedMessagePublicId,
  ] as const;

  const query = useQuery<
    ProviderJourneyMessage | null,
    Error,
    ProviderJourneyMessage | null,
    typeof queryKey
  >({
    queryKey,

    queryFn: () =>
      journeyManagementMessagesApi.getMessage(
        normalizedMessagePublicId,
      ),

    ...options,

    // Keep the identifier guard authoritative.
    // Caller options may disable the query, but cannot enable
    // a query when the message public identifier is empty.
    enabled:
      normalizedMessagePublicId.length > 0 &&
      (options?.enabled ?? true),
  });

  return {
    message: query.data ?? null,

    isLoading: query.isLoading,
    isFetching: query.isFetching,
    isError: query.isError,
    isSuccess: query.isSuccess,
    isPending: query.isPending,

    error: query.error,

    refetch: query.refetch,
  };
}

export default useProviderJourneyMessage;
