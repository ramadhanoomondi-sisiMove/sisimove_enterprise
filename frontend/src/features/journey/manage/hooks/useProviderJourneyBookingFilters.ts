'use client';

import { useMemo, useState } from 'react';

import type { ProviderJourneyBooking } from '../models/provider-journey-booking.model';
import type { JourneyStatus } from '../models/journey-management.enums';

export type ProviderJourneyBookingStatusFilter =
  | 'ALL'
  | JourneyStatus;

export interface UseProviderJourneyBookingFiltersOptions {
  readonly bookings: readonly ProviderJourneyBooking[];
}

export function useProviderJourneyBookingFilters({
  bookings,
}: UseProviderJourneyBookingFiltersOptions) {
  const [search, setSearch] = useState('');
  const [status, setStatus] =
    useState<ProviderJourneyBookingStatusFilter>('ALL');

  const filteredBookings = useMemo(() => {
    const normalizedSearch = search.trim().toLowerCase();

    return bookings.filter((booking) => {
      const matchesStatus =
        status === 'ALL' || booking.status === status;

      const matchesSearch =
        normalizedSearch.length === 0 ||
        booking.publicId.toLowerCase().includes(normalizedSearch);

      return matchesStatus && matchesSearch;
    });
  }, [bookings, search, status]);

  const hasActiveFilters =
    search.trim().length > 0 || status !== 'ALL';

  const clearFilters = () => {
    setSearch('');
    setStatus('ALL');
  };

  return {
    search,
    setSearch,

    status,
    setStatus,

    filteredBookings,
    totalBookings: bookings.length,
    filteredCount: filteredBookings.length,

    hasActiveFilters,
    clearFilters,
  };
}