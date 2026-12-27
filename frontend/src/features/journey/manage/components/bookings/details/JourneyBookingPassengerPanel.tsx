
'use client';

// -----------------------------------------------------------------------------
// sisiMove — Journey Booking Passenger Panel
// -----------------------------------------------------------------------------
//
// Responsibilities:
// - display the passenger associated with a booking;
// - display the number of seats reserved;
// - preserve the booking detail model as the source of truth.
//
// Data boundary:
// - passengerPublicId identifies the passenger;
// - seats represents the number of seats reserved;
// - no passenger profile or contact information is inferred.
// -----------------------------------------------------------------------------

import type {
  HTMLAttributes,
} from 'react';

import type {
  ProviderJourneyBookingDetail,
} from '../../../models/provider-journey-booking-detail.model';

// =============================================================================
// Props
// =============================================================================

export interface JourneyBookingPassengerPanelProps
  extends Omit<HTMLAttributes<HTMLElement>, 'children'> {
  readonly booking: ProviderJourneyBookingDetail;
}

// =============================================================================
// Component
// =============================================================================

export function JourneyBookingPassengerPanel({
  booking,
  className,
  ...sectionProps
}: JourneyBookingPassengerPanelProps) {
  const passengerPublicId = booking.passengerPublicId;

  return (
    <section
      {...sectionProps}
      aria-labelledby="journey-booking-passenger-heading"
      className={[
        'rounded-xl border border-[var(--border)]',
        'bg-[var(--card)] p-4 sm:p-5',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
    >
      <div className="mb-4">
        <h2
          id="journey-booking-passenger-heading"
          className="text-base font-semibold text-[var(--foreground)]"
        >
          Passenger
        </h2>

        <p className="mt-1 text-sm text-[var(--muted-foreground)]">
          Passenger identity and reserved seats.
        </p>
      </div>

      <dl className="grid gap-4 sm:grid-cols-2">
        <div className="min-w-0">
          <dt className="text-xs font-medium uppercase tracking-wide text-[var(--muted-foreground)]">
            Passenger ID
          </dt>

          <dd className="mt-1 break-all text-sm font-medium text-[var(--foreground)]">
            {passengerPublicId}
          </dd>
        </div>

        <div>
          <dt className="text-xs font-medium uppercase tracking-wide text-[var(--muted-foreground)]">
            Seats reserved
          </dt>

          <dd className="mt-1 text-sm font-semibold tabular-nums text-[var(--foreground)]">
            {booking.seats}
            {' '}
            {booking.seats === 1 ? 'seat' : 'seats'}
          </dd>
        </div>
      </dl>
    </section>
  );
}

export default JourneyBookingPassengerPanel;
