// -----------------------------------------------------------------------------
// sisiMove — Journey Booking Detail Pricing
// -----------------------------------------------------------------------------
//
// Presentation of the historical pricing snapshot captured when the booking
// was created, including the persisted SisiMove booking commission assessment.
//
// Responsibilities:
// - Present the price per seat.
// - Present the booked seat count.
// - Present the historical subtotal.
// - Present discounts and adjustments.
// - Present the backend-calculated booking total.
// - Present the persisted booking commission assessment.
// - Present the booking currency.
//
// Non-responsibilities:
// - Recalculating monetary values.
// - Calculating or applying commission.
// - Applying discounts.
// - Applying pricing adjustments.
// - Reading current Journey pricing.
// - Initiating payment.
// - Managing booking lifecycle.
//
// IMPORTANT:
//
// The backend is authoritative for all monetary calculations and pricing
// invariants. This component renders the supplied API values without
// recalculating them.
//
// The commission assessment is displayed separately from the booking total.
// Its inclusion in the payment amount is determined by the backend payment
// contract, not by this presentation component.
// -----------------------------------------------------------------------------

import type { JourneyBookingDetailPricing } from '@/features/journey-booking/models';

// -----------------------------------------------------------------------------
// Types
// -----------------------------------------------------------------------------

export interface JourneyBookingPricingProps {
  readonly pricing: JourneyBookingDetailPricing;
  readonly className?: string;
}

// -----------------------------------------------------------------------------
// Component
// -----------------------------------------------------------------------------

export function JourneyBookingPricing({
  pricing,
  className,
}: JourneyBookingPricingProps) {
  const commission = pricing.commission;

  return (
    <section
      aria-labelledby="journey-booking-pricing-title"
      className={[
        'flex',
        'flex-col',
        'gap-5',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
    >
      {/* -------------------------------------------------------------------
          Section heading
          ------------------------------------------------------------------- */}

      <div>
        <p className="text-xs font-medium uppercase tracking-wide text-[var(--foreground-muted)]">
          Booking price
        </p>

        <h2
          id="journey-booking-pricing-title"
          className="mt-1 text-base font-semibold text-[var(--foreground)]"
        >
          Pricing
        </h2>
      </div>

      {/* -------------------------------------------------------------------
          Pricing breakdown
          ------------------------------------------------------------------- */}

      <div className="overflow-hidden rounded-[var(--radius-lg)] border border-[var(--border)] bg-[var(--surface)]">
        <div className="divide-y divide-[var(--border-subtle)]">
          <PricingRow
            label="Price per seat"
            value={formatMoney(
              pricing.pricePerSeat,
              pricing.currency,
            )}
          />

          <PricingRow
            label="Seats"
            value={String(pricing.seats)}
          />

          <PricingRow
            label="Subtotal"
            value={formatMoney(
              pricing.subtotal,
              pricing.currency,
            )}
          />

          {pricing.discountAmount !== 0 && (
            <PricingRow
              label="Discount"
              value={formatSignedMoney(
                -pricing.discountAmount,
                pricing.currency,
              )}
              valueClassName="text-[var(--success)]"
            />
          )}

          {pricing.adjustmentAmount !== 0 && (
            <PricingRow
              label="Adjustment"
              value={formatSignedMoney(
                pricing.adjustmentAmount,
                pricing.currency,
              )}
            />
          )}

          {/* -------------------------------------------------------------
              Booking total
              ------------------------------------------------------------- */}

          <div className="flex items-center justify-between gap-4 bg-[var(--background-muted)] px-4 py-4">
            <span className="text-sm font-semibold text-[var(--foreground)]">
              Booking total
            </span>

            <span className="text-base font-semibold text-[var(--foreground)]">
              {formatMoney(
                pricing.totalAmount,
                pricing.currency,
              )}
            </span>
          </div>

          {/* -------------------------------------------------------------
              SisiMove booking commission
              ------------------------------------------------------------- */}

          {commission && (
            <>
              <div className="flex flex-col gap-2 px-4 py-4">
                <div className="flex items-center justify-between gap-4">
                  <span className="text-sm font-medium text-[var(--foreground)]">
                    SisiMove booking commission
                  </span>

                  <span className="text-sm font-semibold text-[var(--foreground)]">
                    {formatMoney(
                      commission.amount,
                      commission.currency,
                    )}
                  </span>
                </div>

                <p className="text-xs leading-5 text-[var(--foreground-muted)]">
                  Commission assessed at {commission.percentage}%.
                </p>
              </div>
            </>
          )}
        </div>
      </div>

      {/* -------------------------------------------------------------------
          Historical pricing note
          ------------------------------------------------------------------- */}

      <p className="text-xs leading-5 text-[var(--foreground-muted)]">
        This pricing reflects the values captured when the booking was
        created. It is not recalculated from the current Journey price.
        {commission
          ? ' The commission shown is the persisted assessment recorded for this booking.'
          : ''}
      </p>
    </section>
  );
}

// -----------------------------------------------------------------------------
// Pricing Row
// -----------------------------------------------------------------------------

interface PricingRowProps {
  readonly label: string;
  readonly value: string;
  readonly valueClassName?: string;
}

function PricingRow({
  label,
  value,
  valueClassName,
}: PricingRowProps) {
  return (
    <div className="flex items-center justify-between gap-4 px-4 py-3">
      <span className="text-sm text-[var(--foreground-secondary)]">
        {label}
      </span>

      <span
        className={[
          'text-sm',
          'font-medium',
          'text-[var(--foreground)]',
          valueClassName ?? '',
        ]
          .filter(Boolean)
          .join(' ')}
      >
        {value}
      </span>
    </div>
  );
}

// -----------------------------------------------------------------------------
// Formatting
// -----------------------------------------------------------------------------

/**
 * Formats an API-supplied monetary amount for display.
 *
 * No pricing calculation or currency conversion is performed.
 */
function formatMoney(
  amount: number,
  currency: string,
): string {
  return formatCurrency(amount, currency);
}

function formatSignedMoney(
  amount: number,
  currency: string,
): string {
  const absoluteValue = formatMoney(
    Math.abs(amount),
    currency,
  );

  if (amount > 0) {
    return `+${absoluteValue}`;
  }

  if (amount < 0) {
    return `-${absoluteValue}`;
  }

  return formatMoney(0, currency);
}

function formatCurrency(
  amount: number,
  currency: string,
): string {
  try {
    return new Intl.NumberFormat('en-KE', {
      style: 'currency',
      currency,
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(amount);
  } catch {
    return `${currency} ${amount.toFixed(2)}`;
  }
}