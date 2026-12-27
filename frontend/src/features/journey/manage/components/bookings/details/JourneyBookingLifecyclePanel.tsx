
'use client';

// -----------------------------------------------------------------------------
// sisiMove — Journey Booking Lifecycle Panel
// -----------------------------------------------------------------------------
//
// Responsibilities:
// - display the current booking lifecycle status;
// - display confirmation, cancellation, completion and expiry timestamps;
// - display booking record version;
// - display record creation and update timestamps.
//
// Data boundary:
// - lifecycle information comes from the booking detail model;
// - nullable timestamps are displayed only when present;
// - no lifecycle state is inferred or modified.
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
  JourneyBookingStatusBadge,
} from '../shared/JourneyBookingStatusBadge';

// =============================================================================
// Props
// =============================================================================

export interface JourneyBookingLifecyclePanelProps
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

// =============================================================================
// Information Item
// =============================================================================

interface LifecycleInformationItemProps {
  readonly label: string;
  readonly value: string;
}

function LifecycleInformationItem({
  label,
  value,
}: LifecycleInformationItemProps) {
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

export function JourneyBookingLifecyclePanel({
  booking,
  className,
  ...sectionProps
}: JourneyBookingLifecyclePanelProps) {
  const headingId = useId();

  const lifecycleItems = [
    {
      label: 'Confirmed',
      value: booking.confirmedAt,
    },
    {
      label: 'Cancelled',
      value: booking.cancelledAt,
    },
    {
      label: 'Completed',
      value: booking.completedAt,
    },
    {
      label: 'Expired',
      value: booking.expiredAt,
    },
  ].filter(
    (
      item,
    ): item is {
      label: string;
      value: Date;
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
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2
            id={headingId}
            className="text-base font-semibold text-[var(--foreground)]"
          >
            Booking lifecycle
          </h2>

          <p className="mt-1 text-sm text-[var(--muted-foreground)]">
            Current state and lifecycle history.
          </p>
        </div>

        <JourneyBookingStatusBadge status={booking.status} />
      </div>

      {/* Lifecycle timestamps */}

      <div>
        <h3 className="mb-4 text-sm font-semibold text-[var(--foreground)]">
          Lifecycle events
        </h3>

        {lifecycleItems.length > 0 ? (
          <dl className="grid gap-4 sm:grid-cols-2">
            {lifecycleItems.map((item) => (
              <LifecycleInformationItem
                key={item.label}
                label={item.label}
                value={formatDateTime(item.value)}
              />
            ))}
          </dl>
        ) : (
          <p className="text-sm text-[var(--muted-foreground)]">
            No lifecycle timestamps have been recorded yet.
          </p>
        )}
      </div>

      {/* Audit information */}

      <div className="mt-6 border-t border-[var(--border)] pt-5">
        <h3 className="mb-4 text-sm font-semibold text-[var(--foreground)]">
          Record information
        </h3>

        <dl className="grid gap-4 sm:grid-cols-2">
          <LifecycleInformationItem
            label="Record version"
            value={String(booking.version)}
          />

          <LifecycleInformationItem
            label="Created"
            value={formatDateTime(booking.createdAt)}
          />

          <LifecycleInformationItem
            label="Last updated"
            value={formatDateTime(booking.updatedAt)}
          />
        </dl>
      </div>
    </section>
  );
}

export default JourneyBookingLifecyclePanel;
