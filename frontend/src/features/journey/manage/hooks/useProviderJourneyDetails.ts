// -----------------------------------------------------------------------------
// Path: src/features/provider/journey-management/hooks/useProviderJourneyDetails.ts
// -----------------------------------------------------------------------------
//
// sisiMove — Provider Journey Details Query Hook
//
// Responsibilities:
// - retrieve a single provider journey by public identifier;
// - cache journey details independently;
// - support conditional fetching;
// - expose loading, error, and refresh states;
// - support TanStack Query v5 options.
//
// -----------------------------------------------------------------------------

'use client';

import {
  useQuery,
  type UseQueryOptions,
} from '@tanstack/react-query';

import {
  JourneyManagementApi,
} from '../api/journey-management.api';

import type {
  ProviderJourneyDetail,
} from '../models/provider-journey-detail.model';

// -----------------------------------------------------------------------------
// Query key
// -----------------------------------------------------------------------------

export const PROVIDER_JOURNEY_DETAILS_QUERY_KEY = (
  journeyPublicId: string,
) =>
  [
    'provider',
    'journey-management',
    'journeys',
    'detail',
    journeyPublicId,
  ] as const;

// -----------------------------------------------------------------------------
// Query options
// -----------------------------------------------------------------------------

export type UseProviderJourneyDetailsOptions = Omit<
  UseQueryOptions<
    ProviderJourneyDetail,
    Error,
    ProviderJourneyDetail,
    ReturnType<typeof PROVIDER_JOURNEY_DETAILS_QUERY_KEY>
  >,
  'queryKey' | 'queryFn' | 'enabled'
>;

// -----------------------------------------------------------------------------
// Hook
// -----------------------------------------------------------------------------

export function useProviderJourneyDetails(
  journeyPublicId: string | undefined,
  options?: UseProviderJourneyDetailsOptions,
) {
  const hasJourneyPublicId =
    typeof journeyPublicId === 'string' &&
    journeyPublicId.trim().length > 0;

  const query = useQuery({
    queryKey: PROVIDER_JOURNEY_DETAILS_QUERY_KEY(
      journeyPublicId ?? '',
    ),

    queryFn: () => {
      if (!journeyPublicId) {
        throw new Error(
          'A journey public identifier is required.',
        );
      }

      return JourneyManagementApi.journeys.getMyJourneyDetails(
        journeyPublicId,
      );
    },

    enabled: hasJourneyPublicId,

    ...options,
  });

  return {
    journey: query.data ?? null,

    isLoading: query.isLoading,
    isFetching: query.isFetching,
    isError: query.isError,
    isSuccess: query.isSuccess,
    isPending: query.isPending,

    error: query.error,

    refetch: query.refetch,
  };
}