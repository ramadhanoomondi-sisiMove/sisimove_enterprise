
import Link from 'next/link';
import type { HTMLAttributes } from 'react';

import { AUTHENTICATED_ROUTES } from '@/foundation/routing/authenticated-routes';

import type { ProviderJourneyBooking } from '../../../models/provider-journey-booking.model';

import JourneyBookingPaymentBadge from '../shared/JourneyBookingPaymentBadge';
import JourneyBookingSeatIndicator from '../shared/JourneyBookingSeatIndicator';
import JourneyBookingStatusBadge from '../shared/JourneyBookingStatusBadge';

export interface JourneyBookingCardProps
  extends Omit<HTMLAttributes<HTMLElement>, 'children'> {
  readonly booking: ProviderJourneyBooking;
  readonly journeyPublicId: string;
}

function formatDeparture(
  departureAt: Date | undefined,
  timezone: string | undefined,
): string {
  if (!departureAt || Number.isNaN(departureAt.getTime())) {
    return 'Departure time unavailable';
  }

  try {
    return new Intl.DateTimeFormat('en-KE', {
      dateStyle: 'medium',
      timeStyle: 'short',
      ...(timezone ? { timeZone: timezone } : {}),
    }).format(departureAt);
  } catch {
    return new Intl.DateTimeFormat('en-KE', {
      dateStyle: 'medium',
      timeStyle: 'short',
    }).format(departureAt);
  }
}

function formatAmount(
  amount: number,
  currency: string,
): string {
  try {
    return new Intl.NumberFormat('en-KE', {
      style: 'currency',
      currency,
    }).format(amount);
  } catch {
    return `${currency} ${amount.toLocaleString('en-KE')}`;
  }
}

export function JourneyBookingCard({
  booking,
  journeyPublicId,
  className,
  ...props
}: JourneyBookingCardProps) {
  const snapshot = booking.snapshot;
  const pricing = booking.pricing;
  const payment = booking.payment;

  const detailsHref = AUTHENTICATED_ROUTES.JOURNEY_BOOKING(
    journeyPublicId,
    booking.publicId,
  );

  return (
    <article
      {...props}
      className={[
        'rounded-xl border border-[var(--border)]',
        'bg-[var(--card)] p-4 shadow-sm transition',
        'hover:border-[var(--ring)]/50 sm:p-5',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
    >
      <div className="flex flex-col gap-4">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="min-w-0">
            <p className="text-xs font-medium uppercase tracking-wide text-[var(--muted-foreground)]">
              Booking reference
            </p>

            <p className="mt-1 break-all text-sm font-semibold text-[var(--foreground)]">
              {booking.publicId}
            </p>
          </div>

          <JourneyBookingStatusBadge status={booking.status} />
        </div>

        <div className="grid gap-3 sm:grid-cols-[1fr_auto_1fr] sm:items-center">
          <div className="min-w-0">
            <p className="text-xs text-[var(--muted-foreground)]">
              Origin
            </p>
            <p className="mt-1 truncate text-sm font-semibold text-[var(--foreground)]">
              {snapshot?.originName ?? 'Origin unavailable'}
            </p>
          </div>

          <div
            aria-hidden="true"
            className="hidden text-center text-[var(--muted-foreground)] sm:block"
          >
            →
          </div>

          <div className="min-w-0 sm:text-right">
            <p className="text-xs text-[var(--muted-foreground)]">
              Destination
            </p>
            <p className="mt-1 truncate text-sm font-semibold text-[var(--foreground)]">
              {snapshot?.destinationName ?? 'Destination unavailable'}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border)] pt-3">
          <div>
            <p className="text-xs text-[var(--muted-foreground)]">
              Departure
            </p>
            <p className="mt-1 text-sm text-[var(--foreground)]">
              {formatDeparture(
                snapshot?.departureAt,
                snapshot?.timezone,
              )}
            </p>
          </div>

          <JourneyBookingSeatIndicator seats={booking.seats} />
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border)] pt-3">
          <div className="flex flex-wrap items-center gap-2">
            {payment ? (
              <JourneyBookingPaymentBadge status={payment.status} />
            ) : (
              <span className="text-xs text-[var(--muted-foreground)]">
                Payment information unavailable
              </span>
            )}
          </div>

          {pricing ? (
            <div className="text-right">
              <p className="text-xs text-[var(--muted-foreground)]">
                Booking total
              </p>
              <p className="mt-1 text-sm font-semibold text-[var(--foreground)]">
                {formatAmount(pricing.totalAmount, pricing.currency)}
              </p>
            </div>
          ) : null}
        </div>

        <div className="flex justify-end border-t border-[var(--border)] pt-3">
          <Link
            href={detailsHref}
            className={[
              'inline-flex min-h-10 items-center justify-center gap-2',
              'rounded-lg bg-[var(--primary)] px-4 py-2',
              'text-sm font-semibold text-[var(--primary-foreground)]',
              'transition hover:opacity-90',
              'focus-visible:outline-none focus-visible:ring-2',
              'focus-visible:ring-[var(--ring)]',
            ].join(' ')}
          >
            View booking details
            <span aria-hidden="true">→</span>
          </Link>
        </div>
      </div>
    </article>
  );
}

export default JourneyBookingCard;
