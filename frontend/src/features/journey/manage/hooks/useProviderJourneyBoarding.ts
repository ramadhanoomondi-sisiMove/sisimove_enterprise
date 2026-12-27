'use client';

import { useQuery } from '@tanstack/react-query';

import { JourneyManagementApi } from '../api/journey-management.api';

import type { UseQueryOptions } from '@tanstack/react-query';
import type { ProviderJourneyBoarding } from '../models/provider-journey-boarding.model';

export const PROVIDER_JOURNEY_BOARDING_QUERY_KEY = [
  'provider',
  'journey-management',
  'boarding',
] as const;

export type UseProviderJourneyBoardingOptions = Omit<
  UseQueryOptions<ProviderJourneyBoarding, Error>,
  'queryKey' | 'queryFn'
>;

export function useProviderJourneyBoarding(
  journeyPublicId: string | undefined,
  options?: UseProviderJourneyBoardingOptions,
) {
  const query = useQuery<ProviderJourneyBoarding, Error>({
    queryKey: [
      ...PROVIDER_JOURNEY_BOARDING_QUERY_KEY,
      journeyPublicId,
    ] as const,

    queryFn: () => {
      if (!journeyPublicId) {
        throw new Error('Journey public ID is required.');
      }

      return JourneyManagementApi.boarding.getByJourney(
        journeyPublicId,
      );
    },

    enabled: Boolean(journeyPublicId),
    ...options,
  });

  return {
    boarding: query.data ?? null,
    isLoading: query.isLoading,
    isFetching: query.isFetching,
    isError: query.isError,
    error: query.error,
    isSuccess: query.isSuccess,
    isPending: query.isPending,
    refetch: query.refetch,
  };
}