
'use client';

// -----------------------------------------------------------------------------
// sisiMove — Journey Booking Directory
// -----------------------------------------------------------------------------
//
// Responsibilities:
// - retrieve bookings for the supplied provider Journey;
// - manage local search and status-filter state;
// - compose the booking directory presentation components;
// - present loading, error, empty and populated states;
// - allow the booking collection to be refreshed.
//
// Data source:
// - useProviderJourneyBookings(journeyPublicId)
//
// Architectural rules:
// - journeyPublicId identifies the parent Journey;
// - booking records are retrieved through the existing query hook;
// - search and status filtering are local presentation concerns;
// - this component does not invent API endpoints or booking actions.
//
// -----------------------------------------------------------------------------

import { useMemo, useState } from 'react';
import type { HTMLAttributes } from 'react';

import { useProviderJourneyBookings } from '../../../hooks/useProviderJourneyBookings';

import JourneyBookingDirectoryHeader from './JourneyBookingDirectoryHeader';
import JourneyBookingSearch from './JourneyBookingSearch';
import JourneyBookingFilters from './JourneyBookingFilters';
import JourneyBookingFilterChips from './JourneyBookingFilterChips';
import JourneyBookingList from './JourneyBookingList';
import JourneyBookingCard from './JourneyBookingCard';
import JourneyBookingSkeleton from './JourneyBookingSkeleton';

// -----------------------------------------------------------------------------
// Props
// -----------------------------------------------------------------------------

export interface JourneyBookingDirectoryProps
  extends Omit<HTMLAttributes<HTMLDivElement>, 'children'> {
  readonly journeyPublicId: string;
  readonly title?: string;
  readonly description?: string;
}

// -----------------------------------------------------------------------------
// Component
// -----------------------------------------------------------------------------

export function JourneyBookingDirectory({
  journeyPublicId,
  title = 'Journey bookings',
  description = 'View and manage passenger bookings for this journey.',
  className,
  ...props
}: JourneyBookingDirectoryProps) {
  // ---------------------------------------------------------------------------
  // Query
  // ---------------------------------------------------------------------------

  const {
    bookings,
    isLoading,
    isFetching,
    isError,
    error,
    refetch,
  } = useProviderJourneyBookings(journeyPublicId);

  // ---------------------------------------------------------------------------
  // Local directory state
  // ---------------------------------------------------------------------------

  const [search, setSearch] = useState('');
  const [status, setStatus] = useState('');

  // ---------------------------------------------------------------------------
  // Filter bookings
  // ---------------------------------------------------------------------------

  const filteredBookings = useMemo(() => {
    const normalizedSearch = search.trim().toLowerCase();

    return bookings.filter((booking) => {
      const matchesStatus =
        !status || booking.status === status;

      if (!matchesStatus) {
        return false;
      }

      if (!normalizedSearch) {
        return true;
      }

      const searchableValues = [
        booking.publicId,
        booking.passengerPublicId,
        booking.snapshot?.originName,
        booking.snapshot?.destinationName,
      ];

      return searchableValues.some((value) =>
        value?.toLowerCase().includes(normalizedSearch),
      );
    });
  }, [bookings, search, status]);

  // ---------------------------------------------------------------------------
  // Active filter chips
  // ---------------------------------------------------------------------------

  const activeFilters = useMemo(() => {
    const filters: Array<{
      id: string;
      label: string;
    }> = [];

    if (search.trim()) {
      filters.push({
        id: 'search',
        label: `Search: ${search.trim()}`,
      });
    }

    if (status) {
      filters.push({
        id: 'status',
        label: status
          .toLowerCase()
          .replace(/_/g, ' ')
          .replace(/\b\w/g, (character) =>
            character.toUpperCase(),
          ),
      });
    }

    return filters;
  }, [search, status]);

  // ---------------------------------------------------------------------------
  // Filter actions
  // ---------------------------------------------------------------------------

  function removeFilter(filterId: string) {
    if (filterId === 'search') {
      setSearch('');
    }

    if (filterId === 'status') {
      setStatus('');
    }
  }

  function clearFilters() {
    setSearch('');
    setStatus('');
  }

  // ---------------------------------------------------------------------------
  // Render
  // ---------------------------------------------------------------------------

  return (
    <div
      {...props}
      className={[
        'flex flex-col gap-5',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
    >
      <JourneyBookingDirectoryHeader
        title={title}
        description={description}
        actions={
          <button
            type="button"
            onClick={() => {
              void refetch();
            }}
            disabled={isFetching}
            className={[
              'inline-flex h-10 items-center justify-center gap-2',
              'rounded-lg border border-[var(--border)]',
              'bg-[var(--background)] px-3',
              'text-sm font-medium text-[var(--foreground)]',
              'transition hover:bg-[var(--muted)]',
              'focus-visible:outline-none focus-visible:ring-2',
              'focus-visible:ring-[var(--ring)]',
              'disabled:cursor-not-allowed disabled:opacity-50',
            ].join(' ')}
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              className={[
                'size-4',
                isFetching ? 'animate-spin' : '',
              ].join(' ')}
              aria-hidden="true"
            >
              <path d="M20 7v5h-5" />
              <path d="M4 17v-5h5" />
              <path d="M5.6 9a7 7 0 0 1 11.6-2L20 12" />
              <path d="M18.4 15a7 7 0 0 1-11.6 2L4 12" />
            </svg>

            {isFetching ? 'Refreshing...' : 'Refresh'}
          </button>
        }
      />

      {/* Search and status filters */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end">
        <div className="min-w-0 flex-1">
          <JourneyBookingSearch
            value={search}
            onChange={setSearch}
            aria-label="Search bookings"
          />
        </div>

        <JourneyBookingFilters
          status={status}
          onStatusChange={setStatus}
          disabled={isLoading}
        />
      </div>

      {/* Active filters */}
      <JourneyBookingFilterChips
        filters={activeFilters}
        onRemove={removeFilter}
        onClearAll={clearFilters}
      />

      {/* Directory states */}
      {isLoading ? (
        <JourneyBookingSkeleton count={3} />
      ) : isError ? (
        <div
          className={[
            'rounded-xl border border-[var(--border)]',
            'bg-[var(--card)] p-6 text-center',
          ].join(' ')}
          role="alert"
        >
          <h2 className="text-sm font-semibold text-[var(--foreground)]">
            Unable to load bookings
          </h2>

          <p className="mt-2 text-sm text-[var(--muted-foreground)]">
            {error?.message ??
              'An unexpected error occurred while retrieving bookings.'}
          </p>

          <button
            type="button"
            onClick={() => {
              void refetch();
            }}
            disabled={isFetching}
            className={[
              'mt-4 inline-flex h-10 items-center justify-center',
              'rounded-lg bg-[var(--primary)] px-4',
              'text-sm font-medium text-[var(--primary-foreground)]',
              'transition hover:opacity-90',
              'focus-visible:outline-none focus-visible:ring-2',
              'focus-visible:ring-[var(--ring)]',
              'disabled:cursor-not-allowed disabled:opacity-50',
            ].join(' ')}
          >
            Try again
          </button>
        </div>
      ) : bookings.length === 0 ? (
        <div
          className={[
            'flex min-h-40 flex-col items-center justify-center',
            'rounded-xl border border-dashed border-[var(--border)]',
            'p-6 text-center',
          ].join(' ')}
        >
          <h2 className="text-sm font-semibold text-[var(--foreground)]">
            No bookings yet
          </h2>

          <p className="mt-1 text-sm text-[var(--muted-foreground)]">
            Passenger bookings for this journey will appear here.
          </p>
        </div>
      ) : (
        <div className="flex flex-col gap-3">
          <div className="flex items-center justify-between gap-3">
            <p className="text-sm text-[var(--muted-foreground)]">
              Showing{' '}
              <span className="font-semibold text-[var(--foreground)]">
                {filteredBookings.length}
              </span>{' '}
              of{' '}
              <span className="font-semibold text-[var(--foreground)]">
                {bookings.length}
              </span>{' '}
              bookings
            </p>

            {isFetching ? (
              <span
                className="text-xs text-[var(--muted-foreground)]"
                role="status"
              >
                Updating...
              </span>
            ) : null}
          </div>

          <JourneyBookingList
            bookings={filteredBookings}
            renderBooking={(booking) => (
              <JourneyBookingCard
                booking={booking}
                journeyPublicId={journeyPublicId}
              />
            )}
            emptyState={
              <div className="py-4 text-center">
                <p className="text-sm font-medium text-[var(--foreground)]">
                  No matching bookings
                </p>

                <p className="mt-1 text-sm text-[var(--muted-foreground)]">
                  Try changing your search or status filter.
                </p>

                <button
                  type="button"
                  onClick={clearFilters}
                  className={[
                    'mt-3 text-sm font-medium',
                    'text-[var(--primary)] underline-offset-4',
                    'hover:underline',
                    'focus-visible:outline-none focus-visible:ring-2',
                    'focus-visible:ring-[var(--ring)]',
                  ].join(' ')}
                >
                  Clear filters
                </button>
              </div>
            }
          />
        </div>
      )}
    </div>
  );
}

export default JourneyBookingDirectory;
