// -----------------------------------------------------------------------------
// Path: src/features/provider/journey-management/hooks/useProviderJourneyBooking.ts
// -----------------------------------------------------------------------------
//
// sisiMove — Provider Journey Booking Detail Query Hook
//
// Responsibilities:
// - retrieve an individual booking by public identifier;
// - cache booking details independently;
// - expose the booking and its activity summary;
// - prevent requests without a valid booking identifier;
// - expose loading, error, and refresh states.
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
  ProviderJourneyBookingDetailResponse,
} from '../models/provider-journey-booking-detail.model';

// -----------------------------------------------------------------------------
// Query key
// -----------------------------------------------------------------------------

export const PROVIDER_JOURNEY_BOOKING_QUERY_KEY = (
  bookingPublicId: string,
) =>
  [
    'provider',
    'journey-management',
    'bookings',
    'detail',
    bookingPublicId,
  ] as const;

// -----------------------------------------------------------------------------
// Query options
// -----------------------------------------------------------------------------

export type UseProviderJourneyBookingOptions = Omit<
  UseQueryOptions<
    ProviderJourneyBookingDetailResponse,
    Error,
    ProviderJourneyBookingDetailResponse,
    ReturnType<typeof PROVIDER_JOURNEY_BOOKING_QUERY_KEY>
  >,
  'queryKey' | 'queryFn' | 'enabled'
>;

// -----------------------------------------------------------------------------
// Hook
// -----------------------------------------------------------------------------

export function useProviderJourneyBooking(
  bookingPublicId: string | undefined,
  options?: UseProviderJourneyBookingOptions,
) {
  const hasBookingPublicId =
    typeof bookingPublicId === 'string' &&
    bookingPublicId.trim().length > 0;

  const query = useQuery({
    queryKey: PROVIDER_JOURNEY_BOOKING_QUERY_KEY(
      bookingPublicId ?? '',
    ),

    queryFn: () => {
      if (!bookingPublicId) {
        throw new Error(
          'A booking public identifier is required.',
        );
      }

      return JourneyManagementApi.bookings.getDetail(
        bookingPublicId,
      );
    },

    enabled: hasBookingPublicId,

    ...options,
  });

  return {
    response: query.data ?? null,

    booking: query.data?.booking ?? null,

    activitySummary:
      query.data?.activitySummary ?? null,

    isLoading: query.isLoading,
    isFetching: query.isFetching,
    isError: query.isError,
    isSuccess: query.isSuccess,
    isPending: query.isPending,

    error: query.error,

    refetch: query.refetch,
  };
}