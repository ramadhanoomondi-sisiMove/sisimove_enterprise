
'use client';

// -----------------------------------------------------------------------------
// sisiMove — Journey Booking Cancellation Panel
// -----------------------------------------------------------------------------
//
// Responsibilities:
// - display the booking cancellation record;
// - display the cancellation reason and optional description;
// - display the cancelling actor's public identifier when available;
// - display cancellation and audit timestamps.
//
// Data boundary:
// - cancellation information comes from booking.cancellation;
// - a missing cancellation record is handled explicitly;
// - no cancellation action or actor identity is inferred.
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

import {
  JourneyBookingCancellationReason,
} from '../../../models/provider-journey-booking.enums';

// =============================================================================
// Props
// =============================================================================

export interface JourneyBookingCancellationPanelProps
  extends Omit<HTMLAttributes<HTMLElement>, 'children'> {
  readonly booking: ProviderJourneyBookingDetail;
}

// =============================================================================
// Formatting
// =============================================================================

function formatDateTime(
  value: Date,
): string {
  return new Intl.DateTimeFormat('en-KE', {
    dateStyle: 'medium',
    timeStyle: 'short',
  }).format(value);
}

function formatCancellationReason(
  reason: string,
): string {
  const labels: Record<string, string> = {
    [JourneyBookingCancellationReason.PASSENGER_REQUEST]:
      'Passenger request',

    [JourneyBookingCancellationReason.PROVIDER_REQUEST]:
      'Provider request',

    [JourneyBookingCancellationReason.JOURNEY_CANCELLED]:
      'Journey cancelled',

    [JourneyBookingCancellationReason.NO_SHOW]:
      'Passenger no-show',

    [JourneyBookingCancellationReason.SYSTEM]:
      'System cancellation',

    [JourneyBookingCancellationReason.OTHER]:
      'Other',
  };

  return labels[reason] ?? reason;
}

// =============================================================================
// Information Item
// =============================================================================

interface CancellationInformationItemProps {
  readonly label: string;
  readonly value: string;
  readonly breakAll?: boolean;
}

function CancellationInformationItem({
  label,
  value,
  breakAll = false,
}: CancellationInformationItemProps) {
  return (
    <div className="min-w-0">
      <dt className="text-xs font-medium uppercase tracking-wide text-[var(--muted-foreground)]">
        {label}
      </dt>

      <dd
        className={[
          'mt-1 text-sm font-medium text-[var(--foreground)]',
          breakAll ? 'break-all' : 'break-words',
        ].join(' ')}
      >
        {value}
      </dd>
    </div>
  );
}

// =============================================================================
// Component
// =============================================================================

export function JourneyBookingCancellationPanel({
  booking,
  className,
  ...sectionProps
}: JourneyBookingCancellationPanelProps) {
  const headingId = useId();

  const cancellation = booking.cancellation;

  if (!cancellation) {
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
          Cancellation
        </h2>

        <p className="mt-3 text-sm text-[var(--muted-foreground)]">
          No cancellation record is associated with this booking.
        </p>
      </section>
    );
  }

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
          Cancellation
        </h2>

        <p className="mt-1 text-sm text-[var(--muted-foreground)]">
          Recorded cancellation details.
        </p>
      </div>

      {/* Cancellation reason */}

      <div className="rounded-lg border border-[var(--border)] p-4">
        <p className="text-xs font-medium uppercase tracking-wide text-[var(--muted-foreground)]">
          Reason
        </p>

        <p className="mt-1 text-sm font-semibold text-[var(--foreground)]">
          {formatCancellationReason(cancellation.reason)}
        </p>
      </div>

      {/* Cancellation details */}

      <dl className="mt-5 grid gap-4 sm:grid-cols-2">
        <CancellationInformationItem
          label="Cancellation ID"
          value={cancellation.publicId}
          breakAll
        />

        <CancellationInformationItem
          label="Cancelled at"
          value={formatDateTime(cancellation.cancelledAt)}
        />

        {cancellation.cancelledByPublicId !== null && (
          <CancellationInformationItem
            label="Cancelled by"
            value={cancellation.cancelledByPublicId}
            breakAll
          />
        )}

        <CancellationInformationItem
          label="Record created"
          value={formatDateTime(cancellation.createdAt)}
        />

        <CancellationInformationItem
          label="Last updated"
          value={formatDateTime(cancellation.updatedAt)}
        />
      </dl>

      {/* Optional description */}

      {cancellation.reasonDescription !== null && (
        <div className="mt-5 border-t border-[var(--border)] pt-5">
          <h3 className="text-sm font-semibold text-[var(--foreground)]">
            Additional details
          </h3>

          <p className="mt-2 whitespace-pre-wrap text-sm leading-relaxed text-[var(--muted-foreground)]">
            {cancellation.reasonDescription}
          </p>
        </div>
      )}
    </section>
  );
}

export default JourneyBookingCancellationPanel;
