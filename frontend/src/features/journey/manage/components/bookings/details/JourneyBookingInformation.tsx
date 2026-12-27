
'use client';

// -----------------------------------------------------------------------------
// sisiMove — Journey Booking Information
// -----------------------------------------------------------------------------
//
// Responsibilities:
// - display the journey route recorded in the booking snapshot;
// - display departure and optional arrival times;
// - display the vehicle details captured in the snapshot;
// - preserve historical booking information.
//
// Data boundary:
// - journey information comes from booking.snapshot;
// - nullable fields are displayed only when available;
// - no current journey data is substituted for missing snapshot data.
// -----------------------------------------------------------------------------

import {
  useId,
} from 'react';

import type {
  HTMLAttributes,
} from 'react';

import type {
  ProviderJourneyBookingDetail,
} from '../../../models/provider-journey-booking-detail.model';

// =============================================================================
// Props
// =============================================================================

export interface JourneyBookingInformationProps
  extends Omit<HTMLAttributes<HTMLElement>, 'children'> {
  readonly booking: ProviderJourneyBookingDetail;
}

// =============================================================================
// Formatting
// =============================================================================

function formatDateTime(
  value: Date,
  timezone: string,
): string {
  try {
    return new Intl.DateTimeFormat('en-KE', {
      dateStyle: 'medium',
      timeStyle: 'short',
      timeZone: timezone,
    }).format(value);
  } catch {
    return new Intl.DateTimeFormat('en-KE', {
      dateStyle: 'medium',
      timeStyle: 'short',
    }).format(value);
  }
}

// =============================================================================
// Reusable display row
// =============================================================================

interface InformationItemProps {
  readonly label: string;
  readonly value: string;
}

function InformationItem({
  label,
  value,
}: InformationItemProps) {
  return (
    <div className="min-w-0">
      <dt className="text-xs font-medium uppercase tracking-wide text-[var(--muted-foreground)]">
        {label}
      </dt>

      <dd className="mt-1 break-words text-sm font-medium text-[var(--foreground)]">
        {value}
      </dd>
    </div>
  );
}

// =============================================================================
// Component
// =============================================================================

export function JourneyBookingInformation({
  booking,
  className,
  ...sectionProps
}: JourneyBookingInformationProps) {
  const headingId = useId();

  const snapshot = booking.snapshot;

  if (!snapshot) {
    return (
      <section
        {...sectionProps}
        aria-labelledby={headingId}
        className={[
          'rounded-xl border border-[var(--border)]',
          'bg-[var(--card)] p-4 sm:p-5',
          className,
        ]
          .filter(Boolean)
          .join(' ')}
      >
        <h2
          id={headingId}
          className="text-base font-semibold text-[var(--foreground)]"
        >
          Journey information
        </h2>

        <p className="mt-3 text-sm text-[var(--muted-foreground)]">
          Journey snapshot information is unavailable for this booking.
        </p>
      </section>
    );
  }

  const vehicleItems = [
    {
      label: 'Make',
      value: snapshot.vehicleMake,
    },
    {
      label: 'Model',
      value: snapshot.vehicleModel,
    },
    {
      label: 'Year',
      value:
        snapshot.vehicleYear === null
          ? null
          : String(snapshot.vehicleYear),
    },
    {
      label: 'Colour',
      value: snapshot.vehicleColor,
    },
    {
      label: 'Registration',
      value: snapshot.vehicleRegistration,
    },
  ].filter(
    (
      item,
    ): item is {
      label: string;
      value: string;
    } => item.value !== null,
  );

  return (
    <section
      {...sectionProps}
      aria-labelledby={headingId}
      className={[
        'rounded-xl border border-[var(--border)]',
        'bg-[var(--card)] p-4 sm:p-5',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
    >
      <div className="mb-5">
        <h2
          id={headingId}
          className="text-base font-semibold text-[var(--foreground)]"
        >
          Journey information
        </h2>

        <p className="mt-1 text-sm text-[var(--muted-foreground)]">
          Route, schedule and vehicle details recorded at booking.
        </p>
      </div>

      {/* Route */}

      <div className="rounded-lg border border-[var(--border)] p-4">
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="min-w-0">
            <p className="text-xs font-medium uppercase tracking-wide text-[var(--muted-foreground)]">
              Origin
            </p>

            <p className="mt-1 break-words text-sm font-semibold text-[var(--foreground)]">
              {snapshot.originName}
            </p>
          </div>

          <div className="min-w-0">
            <p className="text-xs font-medium uppercase tracking-wide text-[var(--muted-foreground)]">
              Destination
            </p>

            <p className="mt-1 break-words text-sm font-semibold text-[var(--foreground)]">
              {snapshot.destinationName}
            </p>
          </div>
        </div>
      </div>

      {/* Schedule */}

      <dl className="mt-5 grid gap-4 sm:grid-cols-2">
        <InformationItem
          label="Departure"
          value={formatDateTime(
            snapshot.departureAt,
            snapshot.timezone,
          )}
        />

        {snapshot.arrivalAt !== null && (
          <InformationItem
            label="Arrival"
            value={formatDateTime(
              snapshot.arrivalAt,
              snapshot.timezone,
            )}
          />
        )}

        <InformationItem
          label="Timezone"
          value={snapshot.timezone}
        />
      </dl>

      {/* Vehicle */}

      {vehicleItems.length > 0 && (
        <div className="mt-6 border-t border-[var(--border)] pt-5">
          <h3 className="mb-4 text-sm font-semibold text-[var(--foreground)]">
            Vehicle details
          </h3>

          <dl className="grid gap-4 sm:grid-cols-2">
            {vehicleItems.map((item) => (
              <InformationItem
                key={item.label}
                label={item.label}
                value={item.value}
              />
            ))}
          </dl>
        </div>
      )}
    </section>
  );
}

export default JourneyBookingInformation;
