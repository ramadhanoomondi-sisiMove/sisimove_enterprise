
'use client';

// -----------------------------------------------------------------------------
// Path: src/features/provider/journey-management/hooks/useProviderJourneyBookingOperations.ts
// -----------------------------------------------------------------------------
//
// sisiMove — Provider Journey Booking Operations Hook
//
// Responsibilities:
// - load bookings associated with a provider-owned Journey;
// - optionally load the detail of a selected Booking;
// - derive operational booking counts;
// - expose independent collection and detail loading states;
// - expose refresh and query status;
// - preserve Journey and Booking public identifier boundaries.
//
// Architectural rules:
// - journeyPublicId identifies the Journey aggregate;
// - bookingPublicId identifies an individual Booking aggregate;
// - never substitute one identifier for the other;
// - booking detail remains distinct from the booking collection model;
// - booking statuses are read from authoritative backend responses;
// - this hook does not infer permissions or implement lifecycle rules.
//
// -----------------------------------------------------------------------------

import { useMemo } from 'react';

import { useQuery } from '@tanstack/react-query';

import { JourneyManagementApi } from '../api/journey-management.api';

import {
  JourneyBookingStatus,
} from '../models/provider-journey-booking.enums';

import type {
  ProviderJourneyBookingOperations,
  ProviderJourneyBookingSectionState,
} from '../models/provider-journey-booking-operations.model';

import type {
  ProviderJourneyBookingCollection,
} from '../models/provider-journey-booking.model';

import type {
  ProviderJourneyBookingDetail,
} from '../models/provider-journey-booking-detail.model';

// =============================================================================
// Constants
// =============================================================================

const EMPTY_BOOKINGS: ProviderJourneyBookingCollection = [];

// =============================================================================
// Query Keys
// =============================================================================

export const providerJourneyBookingOperationsKeys = {
  all: ['provider', 'journey-booking-operations'] as const,

  bookings: (journeyPublicId: string) =>
    [
      ...providerJourneyBookingOperationsKeys.all,
      'journey',
      journeyPublicId,
    ] as const,

  detail: (
    journeyPublicId: string,
    bookingPublicId: string,
  ) =>
    [
      ...providerJourneyBookingOperationsKeys.all,
      'journey',
      journeyPublicId,
      'booking',
      bookingPublicId,
    ] as const,
};

// =============================================================================
// Options
// =============================================================================

export interface UseProviderJourneyBookingOperationsOptions {
  journeyPublicId: string;
  bookingPublicId?: string;
  enabled?: boolean;
}

// =============================================================================
// Helpers
// =============================================================================

function getErrorMessage(error: unknown): string | undefined {
  if (error instanceof Error) {
    return error.message;
  }

  if (typeof error === 'string') {
    return error;
  }

  return error === undefined || error === null
    ? undefined
    : 'An unexpected error occurred while loading booking information.';
}

function createSectionState(
  status: ProviderJourneyBookingSectionState['status'],
  error?: unknown,
): ProviderJourneyBookingSectionState {
  return {
    status,
    error: getErrorMessage(error),
  };
}

// =============================================================================
// Booking Summary
// =============================================================================

function createBookingSummary(
  bookings: ProviderJourneyBookingCollection,
) {
  return {
    totalBookings: bookings.length,

    pendingBookings: bookings.filter(
      (booking) =>
        booking.status === JourneyBookingStatus.PENDING,
    ).length,

    confirmedBookings: bookings.filter(
      (booking) =>
        booking.status === JourneyBookingStatus.CONFIRMED,
    ).length,

    cancelledBookings: bookings.filter(
      (booking) =>
        booking.status === JourneyBookingStatus.CANCELLED,
    ).length,

    completedBookings: bookings.filter(
      (booking) =>
        booking.status === JourneyBookingStatus.COMPLETED,
    ).length,

    expiredBookings: bookings.filter(
      (booking) =>
        booking.status === JourneyBookingStatus.EXPIRED,
    ).length,

    totalSeatsBooked: bookings.reduce(
      (total, booking) => total + booking.seats,
      0,
    ),
  };
}

// =============================================================================
// Hook
// =============================================================================

export function useProviderJourneyBookingOperations({
  journeyPublicId,
  bookingPublicId,
  enabled = true,
}: UseProviderJourneyBookingOperationsOptions) {
  const isEnabled =
    enabled && journeyPublicId.trim().length > 0;

  const hasSelectedBooking =
    typeof bookingPublicId === 'string' &&
    bookingPublicId.trim().length > 0;

  // ---------------------------------------------------------------------------
  // Booking Collection
  // ---------------------------------------------------------------------------

  const bookingsQuery = useQuery({
    queryKey:
      providerJourneyBookingOperationsKeys.bookings(journeyPublicId),

    queryFn: () =>
      JourneyManagementApi.bookings.getByJourney(journeyPublicId),

    enabled: isEnabled,

    staleTime: 30_000,
  });

  const bookings =
    bookingsQuery.data ?? EMPTY_BOOKINGS;

  // ---------------------------------------------------------------------------
  // Selected Booking Detail
  // ---------------------------------------------------------------------------

  const selectedBookingQuery = useQuery({
    queryKey: providerJourneyBookingOperationsKeys.detail(
      journeyPublicId,
      bookingPublicId ?? 'unselected',
    ),

    queryFn: async (): Promise<ProviderJourneyBookingDetail> => {
      if (!hasSelectedBooking || !bookingPublicId) {
        throw new Error(
          'A Booking public identifier is required to load booking details.',
        );
      }

      const response =
        await JourneyManagementApi.bookings.getDetail(
          bookingPublicId,
        );

      return response.booking;
    },

    enabled: isEnabled && hasSelectedBooking,

    staleTime: 30_000,
  });

  const selectedBooking =
    selectedBookingQuery.data ?? null;

  // ---------------------------------------------------------------------------
  // Summary
  // ---------------------------------------------------------------------------

  const summary = useMemo(
    () => createBookingSummary(bookings),
    [bookings],
  );

  // ---------------------------------------------------------------------------
  // Section States
  // ---------------------------------------------------------------------------

  const bookingsSection: ProviderJourneyBookingSectionState =
    !isEnabled
      ? createSectionState('idle')
      : bookingsQuery.isPending
        ? createSectionState('loading')
        : bookingsQuery.isError
          ? createSectionState('error', bookingsQuery.error)
          : createSectionState(
              bookings.length === 0 ? 'empty' : 'success',
            );

  const selectedBookingSection: ProviderJourneyBookingSectionState =
    !isEnabled || !hasSelectedBooking
      ? createSectionState('idle')
      : selectedBookingQuery.isPending
        ? createSectionState('loading')
        : selectedBookingQuery.isError
          ? createSectionState('error', selectedBookingQuery.error)
          : createSectionState(
              selectedBooking ? 'success' : 'empty',
            );

  const summarySection: ProviderJourneyBookingSectionState =
    !isEnabled
      ? createSectionState('idle')
      : bookingsQuery.isPending
        ? createSectionState('loading')
        : bookingsQuery.isError
          ? createSectionState('error', bookingsQuery.error)
          : createSectionState('success');

  // ---------------------------------------------------------------------------
  // Last Refreshed
  // ---------------------------------------------------------------------------

  const lastUpdatedAt = Math.max(
    bookingsQuery.dataUpdatedAt,
    hasSelectedBooking
      ? selectedBookingQuery.dataUpdatedAt
      : 0,
  );

  const lastRefreshedAt =
    lastUpdatedAt > 0
      ? new Date(lastUpdatedAt)
      : undefined;

  // ---------------------------------------------------------------------------
  // Operations Workspace
  // ---------------------------------------------------------------------------

  const operations: ProviderJourneyBookingOperations = {
    journeyPublicId,

    bookings,

    selectedBooking,

    summary,

    sections: {
      bookings: bookingsSection,
      selectedBooking: selectedBookingSection,
      summary: summarySection,
    },

    lastRefreshedAt,
  };

  // ---------------------------------------------------------------------------
  // Refresh
  // ---------------------------------------------------------------------------

  const refetch = async () => {
    const results = await Promise.all([
      bookingsQuery.refetch(),

      ...(hasSelectedBooking
        ? [selectedBookingQuery.refetch()]
        : []),
    ]);

    return results;
  };

  // ---------------------------------------------------------------------------
  // Return
  // ---------------------------------------------------------------------------

  return {
    ...operations,

    isEnabled,

    isLoading:
      bookingsQuery.isPending ||
      (hasSelectedBooking && selectedBookingQuery.isPending),

    isFetching:
      bookingsQuery.isFetching ||
      (hasSelectedBooking && selectedBookingQuery.isFetching),

    isError:
      bookingsQuery.isError ||
      (hasSelectedBooking && selectedBookingQuery.isError),

    error:
      bookingsQuery.error ??
      (hasSelectedBooking
        ? selectedBookingQuery.error
        : null) ??
      null,

    refetch,
  };
}
