
'use client';

// -----------------------------------------------------------------------------
// sisiMove — Provider Journey Booking Details Page
// -----------------------------------------------------------------------------
//
// Responsibilities:
// - resolve Journey and booking identifiers from the route;
// - load the selected booking through the existing query hook;
// - render the booking detail component;
// - provide navigation back to the booking directory.
//
// Data boundary:
// - useProviderJourneyBooking owns booking retrieval;
// - JourneyBookingDetails receives the loaded booking;
// - this page does not perform booking mutations.
// -----------------------------------------------------------------------------

import Link from 'next/link';
import { useParams } from 'next/navigation';

import {
  ArrowLeft,
} from 'lucide-react';

import {
  AUTHENTICATED_ROUTES,
} from '@/foundation/routing/authenticated-routes';

import {
  useProviderJourneyBooking,
} from '@/features/journey/manage/hooks/useProviderJourneyBooking';

import {
  JourneyBookingDetails,
} from '@/features/journey/manage/components/bookings/details/JourneyBookingDetails';


// =============================================================================
// Component
// =============================================================================

export default function JourneyBookingDetailsPage() {
  const params = useParams<{
    publicId: string;
    bookingPublicId: string;
  }>();

  const journeyPublicId = params.publicId?.trim() ?? '';
  const bookingPublicId = params.bookingPublicId?.trim() ?? '';

  const hasValidIdentifiers =
    journeyPublicId.length > 0 &&
    bookingPublicId.length > 0;

  const bookingsHref = hasValidIdentifiers
    ? AUTHENTICATED_ROUTES.JOURNEY_BOOKINGS(journeyPublicId)
    : '/my-journeys';

  // The hook internally disables the query when the identifier is absent.
  const {
    booking,
    isLoading,
    isError,
    error,
    refetch,
  } = useProviderJourneyBooking(
    hasValidIdentifiers ? bookingPublicId : undefined,
  );

  return (
    <div className="w-full space-y-6">
      {/* Return navigation */}

      <Link
        href={bookingsHref}
        className="inline-flex min-h-10 items-center gap-2 rounded-[var(--radius-md)] text-sm font-medium text-[var(--foreground-secondary)] transition-colors hover:text-[var(--foreground)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--brand)]"
      >
        <ArrowLeft
          size={18}
          aria-hidden="true"
        />
        <span>Back to bookings</span>
      </Link>

      {!hasValidIdentifiers && (
        <section
          className="rounded-[var(--radius-lg)] border border-[var(--border)] p-6"
          role="alert"
        >
          <h1 className="text-lg font-semibold text-[var(--foreground)]">
            Booking unavailable
          </h1>
          <p className="mt-2 text-sm text-[var(--foreground-secondary)]">
            A valid Journey identifier and booking identifier are required.
          </p>
        </section>
      )}

      {hasValidIdentifiers && isLoading && (
        <div
          className="space-y-5"
          aria-busy="true"
          aria-label="Loading booking details"
        >
          <div className="h-7 w-56 animate-pulse rounded-md bg-[var(--background-muted)]" />

          {Array.from({ length: 4 }, (_, index) => (
            <div
              key={index}
              className="space-y-4 rounded-[var(--radius-lg)] border border-[var(--border)] p-5"
            >
              <div className="h-5 w-40 animate-pulse rounded bg-[var(--background-muted)]" />
              <div className="h-4 w-full animate-pulse rounded bg-[var(--background-muted)]" />
              <div className="h-4 w-2/3 animate-pulse rounded bg-[var(--background-muted)]" />
            </div>
          ))}

          <span className="sr-only">
            Loading booking details. Please wait.
          </span>
        </div>
      )}

      {hasValidIdentifiers && isError && (
        <section
          className="rounded-[var(--radius-lg)] border border-[var(--border)] p-6 sm:p-8"
          role="alert"
        >
          <div className="mx-auto max-w-xl space-y-4 text-center">
            <h1 className="text-lg font-semibold text-[var(--foreground)]">
              Unable to load booking
            </h1>

            <p className="text-sm leading-6 text-[var(--foreground-secondary)]">
              {error?.message ||
                'Something went wrong while loading this booking.'}
            </p>

            <button
              type="button"
              onClick={() => void refetch()}
              className="inline-flex min-h-10 items-center justify-center rounded-[var(--radius-md)] bg-[var(--brand)] px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-[var(--brand-hover)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--brand)]"
            >
              Try again
            </button>
          </div>
        </section>
      )}

      {hasValidIdentifiers &&
        !isLoading &&
        !isError &&
        !booking && (
          <section
            className="rounded-[var(--radius-lg)] border border-[var(--border)] p-6"
            role="status"
          >
            <h1 className="text-lg font-semibold text-[var(--foreground)]">
              Booking not found
            </h1>
            <p className="mt-2 text-sm text-[var(--foreground-secondary)]">
              This booking could not be found or is no longer available.
            </p>
          </section>
        )}

      {hasValidIdentifiers &&
        !isLoading &&
        !isError &&
        booking && (
          <JourneyBookingDetails
            booking={booking}
          />
        )}
    </div>
  );
}
