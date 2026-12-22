
 // -----------------------------------------------------------------------------
 // sisiMove — Journey Price
 // -----------------------------------------------------------------------------
 //
 // Responsibilities:
 // - present the provider-supplied base price per passenger seat;
 // - optionally present the active booking commission preview;
 // - optionally present the indicative member total per seat;
 // - preserve backend-supplied amounts and currency;
 // - support both public and authenticated Journey projections.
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

import { Banknote } from "lucide-react";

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

  /**
   * Optional additional CSS classes.
   */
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
        `Base price per seat ${formattedBasePrice}`,
        `Booking commission ${formattedCommission}`,
        `Indicative total per seat ${formattedTotal}`,
      ].join(". ")
    : `Price per seat ${formattedBasePrice}`;

  return (
    <div
      className={cn(
        "min-w-0",
        "max-w-full",
        "space-y-[clamp(0.16rem,0.45vw,0.4rem)]",
        className,
      )}
      aria-label={accessibilityLabel}
    >
      {/* ---------------------------------------------------------------------
          Displayed Price
          --------------------------------------------------------------------- */}

      <div className="min-w-0">
        <span
          className={cn(
            "mb-[clamp(0.1rem,0.3vw,0.25rem)]",
            "block",
            "text-[clamp(0.3rem,0.52vw,0.5rem)]",
            "font-semibold",
            "uppercase",
            "tracking-wide",
            "text-[var(--foreground-muted)]",
          )}
        >
          {bookingCommission ? "Total per seat" : "Price per seat"}
        </span>

        <span
          className={cn(
            "inline-flex",
            "min-w-0",
            "max-w-full",
            "items-center",
            "gap-[clamp(0.2rem,0.55vw,0.45rem)]",
            "whitespace-nowrap",
            "overflow-hidden",
          )}
        >
          <span
            aria-hidden="true"
            className={cn(
              "flex",
              "shrink-0",
              "items-center",
              "justify-center",
              "rounded-full",
              "bg-[var(--brand-soft)]",
              "text-[var(--brand)]",
              "size-[clamp(1rem,2.2vw,1.75rem)]",
            )}
          >
            <Banknote
              aria-hidden="true"
              className="size-[clamp(0.55rem,1vw,0.9rem)]"
            />
          </span>

          <span
            className={cn(
              "min-w-0",
              "max-w-full",
              "truncate",
              "font-extrabold",
              "leading-none",
              "tracking-tight",
              "text-[var(--foreground)]",
              "text-[clamp(0.58rem,1.25vw,1rem)]",
            )}
          >
            {formattedTotal}
          </span>
        </span>
      </div>

      {/* ---------------------------------------------------------------------
          Public Marketplace Price Breakdown
          --------------------------------------------------------------------- */}

      {bookingCommission ? (
        <div
          className={cn(
            "min-w-0",
            "space-y-[clamp(0.08rem,0.25vw,0.2rem)]",
            "border-t",
            "border-[var(--border-subtle)]",
            "pt-[clamp(0.12rem,0.35vw,0.3rem)]",
          )}
        >
          <div className="flex min-w-0 items-center justify-between gap-1">
            <span className="truncate text-[clamp(0.3rem,0.52vw,0.5rem)] text-[var(--foreground-muted)]">
              Base fare
            </span>

            <span className="shrink-0 text-[clamp(0.3rem,0.52vw,0.5rem)] font-semibold text-[var(--foreground-secondary)]">
              {formattedBasePrice}
            </span>
          </div>

          <div className="flex min-w-0 items-center justify-between gap-1">
            <span className="truncate text-[clamp(0.3rem,0.52vw,0.5rem)] text-[var(--foreground-muted)]">
              Booking fee ({bookingCommission.percentage}%)
            </span>

            <span className="shrink-0 text-[clamp(0.3rem,0.52vw,0.5rem)] font-semibold text-[var(--foreground-secondary)]">
              {formattedCommission}
            </span>
          </div>
        </div>
      ) : null}
    </div>
  );
}

export default JourneyPrice;
