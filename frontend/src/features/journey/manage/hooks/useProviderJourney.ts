// -----------------------------------------------------------------------------
// Path: src/features/provider/journey-management/hooks/useProviderJourney.ts
// -----------------------------------------------------------------------------
//
// sisiMove — Provider Journey Query Hook
//
// Responsibilities:
// - retrieve the authenticated provider's journeys;
// - cache journey data using TanStack Query;
// - expose loading, error, and refresh states;
// - support optional query configuration;
// - keep API communication inside the API layer.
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

export const PROVIDER_JOURNEY_QUERY_KEY = [
  'provider',
  'journey-management',
  'journeys',
] as const;

// -----------------------------------------------------------------------------
// Query options
// -----------------------------------------------------------------------------

export type UseProviderJourneyOptions = Omit<
  UseQueryOptions<
    ProviderJourneyDetail[],
    Error,
    ProviderJourneyDetail[],
    typeof PROVIDER_JOURNEY_QUERY_KEY
  >,
  'queryKey' | 'queryFn'
>;

// -----------------------------------------------------------------------------
// Hook
// -----------------------------------------------------------------------------

export function useProviderJourney(
  options?: UseProviderJourneyOptions,
) {
  const query = useQuery<
    ProviderJourneyDetail[],
    Error,
    ProviderJourneyDetail[],
    typeof PROVIDER_JOURNEY_QUERY_KEY
  >({
    queryKey: PROVIDER_JOURNEY_QUERY_KEY,

    queryFn: () =>
      JourneyManagementApi.journeys.getMyJourneys(),

    ...options,
  });

  return {
    journeys: query.data ?? [],

    isLoading: query.isLoading,
    isFetching: query.isFetching,
    isError: query.isError,
    isSuccess: query.isSuccess,
    isPending: query.isPending,

    error: query.error,

    refetch: query.refetch,
  };
}