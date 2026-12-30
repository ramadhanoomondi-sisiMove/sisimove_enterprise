// -----------------------------------------------------------------------------
// sisiMove — Journey Price
// -----------------------------------------------------------------------------
//
// Responsibilities:
// - present the provider-supplied base price per passenger seat;
// - present the active booking commission preview when available;
// - present the indicative passenger total per seat;
// - preserve backend-supplied amounts and currency;
// - support public and authenticated Journey projections.
//
// Public marketplace:
//   Base fare + booking commission = indicative member total.
//
// Provider My Journeys:
//   Base fare only.
//
// This component does NOT:
// - calculate commission;
// - calculate booking totals;
// - apply pricing rules;
// - recreate Commercial domain behavior.
//
// -----------------------------------------------------------------------------

import { Banknote, CheckCircle2 } from "lucide-react";

import type {
  JourneyPricing,
  JourneyBookingCommission,
} from "@/features/journey/models";

import { formatCurrency } from "@/foundation/formatters/currency";
import { cn } from "@/foundation/utils/cn";

// =============================================================================
// Props
// =============================================================================

export interface JourneyPriceProps {
  /**
   * Provider's base Journey price per passenger seat.
   */
  readonly pricing: JourneyPricing;

  /**
   * Active Commercial booking commission preview.
   *
   * Supplied by the public Journey projection only.
   * Provider-owned MyJourney projections do not contain this property.
   */
  readonly bookingCommission?: JourneyBookingCommission;

  readonly className?: string;
}

// =============================================================================
// Component
// =============================================================================

export function JourneyPrice({
  pricing,
  bookingCommission,
  className,
}: JourneyPriceProps) {
  const formattedBasePrice = formatCurrency(
    pricing.amount,
    pricing.currency,
  );

  const formattedCommission = bookingCommission
    ? formatCurrency(
        bookingCommission.amount,
        bookingCommission.currency,
      )
    : null;

  const formattedTotal = bookingCommission
    ? formatCurrency(
        bookingCommission.totalAmount,
        bookingCommission.currency,
      )
    : formattedBasePrice;

  const accessibilityLabel = bookingCommission
    ? [
        `Provider fare per seat: ${formattedBasePrice}`,
        `Booking commission: ${formattedCommission}`,
        `Total payable per seat: ${formattedTotal}`,
      ].join(". ")
    : `Provider price per seat: ${formattedBasePrice}`;

  return (
    <div
      className={cn(
        "min-w-0 max-w-full space-y-3",
        className,
      )}
      aria-label={accessibilityLabel}
    >
      {/* ------------------------------------------------------------------- */}
      {/* Main Price                                                          */}
      {/* ------------------------------------------------------------------- */}

      <div className="min-w-0">
        <span className="mb-1 block text-[10px] font-semibold uppercase tracking-wider text-[var(--foreground-muted)]">
          {bookingCommission
            ? "Total payable per seat"
            : "Price per seat"}
        </span>

        <div className="flex min-w-0 items-center gap-2">
          <span
            aria-hidden="true"
            className="flex size-8 shrink-0 items-center justify-center rounded-full bg-[var(--brand-soft)] text-[var(--brand)]"
          >
            <Banknote className="size-4" />
          </span>

          <span className="min-w-0 truncate text-base font-extrabold tracking-tight text-[var(--foreground)] sm:text-lg">
            {formattedTotal}
          </span>
        </div>
      </div>

      {/* ------------------------------------------------------------------- */}
      {/* Public Marketplace Price Breakdown                                  */}
      {/* ------------------------------------------------------------------- */}

      {bookingCommission && (
        <div className="space-y-2 border-t border-[var(--border-subtle)] pt-3">
          {/* Provider fare */}

          <div className="flex items-center justify-between gap-3">
            <span className="text-xs text-[var(--foreground-secondary)]">
              Provider fare
            </span>

            <span className="shrink-0 text-xs font-semibold text-[var(--foreground)]">
              {formattedBasePrice}
            </span>
          </div>

          {/* Booking commission */}

          <div className="flex items-center justify-between gap-3">
            <div className="min-w-0">
              <span className="text-xs text-[var(--foreground-secondary)]">
                Booking commission
              </span>

              <span className="ml-1 text-xs text-[var(--foreground-muted)]">
                ({bookingCommission.percentage}%)
              </span>
            </div>

            <span className="shrink-0 text-xs font-semibold text-[var(--foreground)]">
              {formattedCommission}
            </span>
          </div>

          {/* Total */}

          <div className="flex items-center justify-between gap-3 rounded-lg bg-[var(--brand-soft)] px-3 py-2">
            <span className="text-xs font-bold text-[var(--foreground)]">
              Passenger pays
            </span>

            <span className="shrink-0 text-sm font-extrabold text-[var(--brand)]">
              {formattedTotal}
            </span>
          </div>

          {/* Published preview indicator */}

          <div className="flex items-center gap-1.5 pt-1 text-[11px] text-[var(--success)]">
            <CheckCircle2
              aria-hidden="true"
              className="size-3.5 shrink-0"
            />

            <span>Includes published booking commission</span>
          </div>
        </div>
      )}
    </div>
  );
}

export default JourneyPrice;