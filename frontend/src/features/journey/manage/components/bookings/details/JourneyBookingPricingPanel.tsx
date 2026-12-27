
'use client';

// -----------------------------------------------------------------------------
// sisiMove — Journey Booking Pricing Panel
// -----------------------------------------------------------------------------
//
// Responsibilities:
// - display the booking's historical pricing breakdown;
// - display price per seat and reserved seat count;
// - display subtotal, discount, adjustment and total;
// - preserve backend-provided monetary values.
//
// Data boundary:
// - all pricing values come from booking.pricing;
// - a missing pricing snapshot is handled explicitly;
// - no pricing values are recalculated.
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

export interface JourneyBookingPricingPanelProps
  extends Omit<HTMLAttributes<HTMLElement>, 'children'> {
  readonly booking: ProviderJourneyBookingDetail;
}

// =============================================================================
// Formatting
// =============================================================================

function formatMoney(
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

// =============================================================================
// Pricing row
// =============================================================================

interface PricingRowProps {
  readonly label: string;
  readonly amount: number;
  readonly currency: string;
  readonly emphasis?: boolean;
}

function PricingRow({
  label,
  amount,
  currency,
  emphasis = false,
}: PricingRowProps) {
  return (
    <div className="flex items-start justify-between gap-4">
      <dt
        className={[
          'text-sm',
          emphasis
            ? 'font-semibold text-[var(--foreground)]'
            : 'text-[var(--muted-foreground)]',
        ].join(' ')}
      >
        {label}
      </dt>

      <dd
        className={[
          'shrink-0 text-right tabular-nums',
          emphasis
            ? 'text-base font-bold text-[var(--foreground)]'
            : 'text-sm font-medium text-[var(--foreground)]',
        ].join(' ')}
      >
        {formatMoney(amount, currency)}
      </dd>
    </div>
  );
}

// =============================================================================
// Component
// =============================================================================

export function JourneyBookingPricingPanel({
  booking,
  className,
  ...sectionProps
}: JourneyBookingPricingPanelProps) {
  const headingId = useId();

  const pricing = booking.pricing;

  if (!pricing) {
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
          Pricing
        </h2>

        <p className="mt-3 text-sm text-[var(--muted-foreground)]">
          Pricing information is unavailable for this booking.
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
          Pricing
        </h2>

        <p className="mt-1 text-sm text-[var(--muted-foreground)]">
          Recorded booking price breakdown.
        </p>
      </div>

      <div className="mb-5 rounded-lg border border-[var(--border)] p-4">
        <div className="flex items-center justify-between gap-4">
          <div>
            <p className="text-xs font-medium uppercase tracking-wide text-[var(--muted-foreground)]">
              Reserved seats
            </p>

            <p className="mt-1 text-lg font-semibold tabular-nums text-[var(--foreground)]">
              {pricing.seats}
            </p>
          </div>

          <div className="text-right">
            <p className="text-xs font-medium uppercase tracking-wide text-[var(--muted-foreground)]">
              Price per seat
            </p>

            <p className="mt-1 text-sm font-semibold tabular-nums text-[var(--foreground)]">
              {formatMoney(
                pricing.pricePerSeat,
                pricing.currency,
              )}
            </p>
          </div>
        </div>
      </div>

      <dl className="space-y-4">
        <PricingRow
          label="Subtotal"
          amount={pricing.subtotal}
          currency={pricing.currency}
        />

        <PricingRow
          label="Discount"
          amount={-Math.abs(pricing.discountAmount)}
          currency={pricing.currency}
        />

        <PricingRow
          label="Adjustment"
          amount={pricing.adjustmentAmount}
          currency={pricing.currency}
        />

        <div className="border-t border-[var(--border)] pt-4">
          <PricingRow
            label="Total amount"
            amount={pricing.totalAmount}
            currency={pricing.currency}
            emphasis
          />
        </div>
      </dl>
    </section>
  );
}

export default JourneyBookingPricingPanel;
