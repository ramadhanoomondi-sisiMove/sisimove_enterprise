'use client';

import { useQuery } from '@tanstack/react-query';

import { JourneyManagementApi } from '../api/journey-management.api';

import type { UseQueryOptions } from '@tanstack/react-query';
import type { ProviderJourneyBoardingParticipant } from '../models/provider-journey-boarding-participant.model';

export const PROVIDER_JOURNEY_BOARDING_PARTICIPANTS_QUERY_KEY = [
  'provider',
  'journey-management',
  'boarding',
  'participants',
] as const;

export type UseProviderJourneyBoardingParticipantsOptions = Omit<
  UseQueryOptions<
    ProviderJourneyBoardingParticipant[],
    Error
  >,
  'queryKey' | 'queryFn'
>;

export function useProviderJourneyBoardingParticipants(
  journeyBoardingPublicId: string | undefined,
  options?: UseProviderJourneyBoardingParticipantsOptions,
) {
  const query = useQuery<
    ProviderJourneyBoardingParticipant[],
    Error
  >({
    queryKey: [
      ...PROVIDER_JOURNEY_BOARDING_PARTICIPANTS_QUERY_KEY,
      journeyBoardingPublicId,
    ] as const,

    queryFn: () => {
      if (!journeyBoardingPublicId) {
        throw new Error('Journey boarding public ID is required.');
      }

      return JourneyManagementApi.boarding.getParticipants(
        journeyBoardingPublicId,
      );
    },

    enabled: Boolean(journeyBoardingPublicId),
    ...options,
  });

  return {
    participants: query.data ?? [],
    totalParticipants: query.data?.length ?? 0,
    isLoading: query.isLoading,
    isFetching: query.isFetching,
    isError: query.isError,
    error: query.error,
    isSuccess: query.isSuccess,
    isPending: query.isPending,
    refetch: query.refetch,
  };
}