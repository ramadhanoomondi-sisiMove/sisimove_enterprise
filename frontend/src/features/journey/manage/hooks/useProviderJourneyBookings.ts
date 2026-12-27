// -----------------------------------------------------------------------------
// Path: src/features/provider/journey-management/hooks/useProviderJourneyBookings.ts
// -----------------------------------------------------------------------------
//
// sisiMove — Provider Journey Bookings Query Hook
//
// Responsibilities:
// - retrieve bookings associated with a provider journey;
// - cache bookings independently for each journey;
// - prevent requests without a valid journey identifier;
// - expose loading, error, and refresh states;
// - support TanStack Query v5 configuration.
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
  ProviderJourneyBooking,
} from '../models/provider-journey-booking.model';

// -----------------------------------------------------------------------------
// Query key
// -----------------------------------------------------------------------------

export const PROVIDER_JOURNEY_BOOKINGS_QUERY_KEY = (
  journeyPublicId: string,
) =>
  [
    'provider',
    'journey-management',
    'journeys',
    journeyPublicId,
    'bookings',
  ] as const;

// -----------------------------------------------------------------------------
// Query options
// -----------------------------------------------------------------------------

export type UseProviderJourneyBookingsOptions = Omit<
  UseQueryOptions<
    ProviderJourneyBooking[],
    Error,
    ProviderJourneyBooking[],
    ReturnType<typeof PROVIDER_JOURNEY_BOOKINGS_QUERY_KEY>
  >,
  'queryKey' | 'queryFn' | 'enabled'
>;

// -----------------------------------------------------------------------------
// Hook
// -----------------------------------------------------------------------------

export function useProviderJourneyBookings(
  journeyPublicId: string | undefined,
  options?: UseProviderJourneyBookingsOptions,
) {
  const hasJourneyPublicId =
    typeof journeyPublicId === 'string' &&
    journeyPublicId.trim().length > 0;

  const query = useQuery({
    queryKey: PROVIDER_JOURNEY_BOOKINGS_QUERY_KEY(
      journeyPublicId ?? '',
    ),

    queryFn: () => {
      if (!journeyPublicId) {
        throw new Error(
          'A journey public identifier is required.',
        );
      }

      return JourneyManagementApi.bookings.getByJourney(
        journeyPublicId,
      );
    },

    enabled: hasJourneyPublicId,

    ...options,
  });

  return {
    bookings: query.data ?? [],

    isLoading: query.isLoading,
    isFetching: query.isFetching,
    isError: query.isError,
    isSuccess: query.isSuccess,
    isPending: query.isPending,

    error: query.error,

    refetch: query.refetch,
  };
}