// -----------------------------------------------------------------------------
// sisiMove — Journey Pricing
// -----------------------------------------------------------------------------
//
// Presents the Journey's published price.
//
// Product role:
//
//     Clear cost
//          │
//          ▼
//     Understand the Journey
//          │
//          ▼
//     Decide whether to book
//
// Responsibilities:
// - present the provider-supplied base fare;
// - present the active booking commission preview when available;
// - present the indicative passenger total per seat;
// - preserve backend-supplied amounts and currency.
//
// Non-responsibilities:
// - no API calls;
// - no data fetching;
// - no booking logic;
// - no fee calculation;
// - no currency conversion;
// - no payment logic;
// - no mutation.
//
// The pricing and commission projections are authoritative. The frontend
// presents their supplied values without recreating Commercial calculations.
//
// -----------------------------------------------------------------------------

import {
  Banknote,
  CheckCircle2,
} from "lucide-react";

import { cn } from "@/foundation";

import type {
  JourneyPricing as JourneyPricingModel,
  JourneyBookingCommission,
} from "@/features/journey/models";

import { JourneyPrice } from "../shared";

// =============================================================================
// Props
// =============================================================================

export interface JourneyPricingProps {
  /**
   * Provider-supplied published Journey fare per passenger seat.
   */
  readonly pricing: JourneyPricingModel;

  /**
   * Active Commercial booking commission preview.
   *
   * Supplied by the public Journey projection.
   *
   * Provider-owned Journey projections may omit this property.
   */
  readonly bookingCommission?: JourneyBookingCommission;

  readonly className?: string;
}

// =============================================================================
// Component
// =============================================================================

export function JourneyPricing({
  pricing,
  bookingCommission,
  className,
}: JourneyPricingProps) {
  const hasBookingCommission =
    bookingCommission !== undefined;

  return (
    <section
      className={cn(
        "w-full",
        "overflow-hidden",
        "rounded-[var(--radius-xl)]",
        "border",
        "border-[var(--border)]",
        "bg-[var(--surface)]",
        "shadow-[var(--shadow-sm)]",
        className,
      )}
      aria-labelledby="journey-pricing-heading"
    >
      {/* ------------------------------------------------------------------- */}
      {/* Header                                                              */}
      {/* ------------------------------------------------------------------- */}

      <div
        className={cn(
          "border-b",
          "border-[var(--border-subtle)]",
          "bg-[var(--background-brand)]",
          "px-5",
          "py-5",
          "sm:px-6",
          "sm:py-6",
        )}
      >
        <div
          className={cn(
            "flex",
            "items-center",
            "gap-2",
            "text-xs",
            "font-bold",
            "uppercase",
            "tracking-[0.14em]",
            "text-[var(--brand)]",
          )}
        >
          <Banknote
            aria-hidden="true"
            className="size-3.5"
          />

          <span>Cost sharing</span>
        </div>

        <h2
          id="journey-pricing-heading"
          className={cn(
            "mt-1.5",
            "text-xl",
            "font-bold",
            "tracking-tight",
            "text-[var(--foreground)]",
            "sm:text-2xl",
          )}
        >
          Your seat on this Journey
        </h2>

        <p
          className={cn(
            "mt-1",
            "max-w-2xl",
            "text-sm",
            "leading-5",
            "text-[var(--foreground-muted)]",
          )}
        >
          {hasBookingCommission
            ? "See the provider fare, booking commission and total payable for one seat."
            : "The published cost-sharing amount for a seat on this Journey."}
        </p>
      </div>

      {/* ------------------------------------------------------------------- */}
      {/* Price                                                               */}
      {/* ------------------------------------------------------------------- */}

      <div className="p-4 sm:p-5">
        <div
          className={cn(
            "relative",
            "overflow-hidden",
            "rounded-[var(--radius-lg)]",
            "border",
            "border-[var(--brand)]/15",
            "bg-[var(--brand-soft)]",
            "p-5",
            "sm:p-6",
          )}
        >
          {/* Decorative visual cue */}

          <div
            aria-hidden="true"
            className={cn(
              "pointer-events-none",
              "absolute",
              "-right-8",
              "-top-8",
              "size-28",
              "rounded-full",
              "bg-[var(--brand)]/5",
            )}
          />

          <div
            className={cn(
              "relative",
              "flex",
              "flex-col",
              "gap-5",
              "sm:flex-row",
              "sm:items-center",
              "sm:justify-between",
            )}
          >
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-4">
                <div
                  aria-hidden="true"
                  className={cn(
                    "flex",
                    "size-12",
                    "shrink-0",
                    "items-center",
                    "justify-center",
                    "rounded-full",
                    "bg-[var(--surface)]",
                    "text-[var(--brand)]",
                    "shadow-[var(--shadow-sm)]",
                  )}
                >
                  <Banknote className="size-6" />
                </div>

                <div className="min-w-0">
                  <p
                    className={cn(
                      "text-xs",
                      "font-semibold",
                      "uppercase",
                      "tracking-[0.1em]",
                      "text-[var(--foreground-muted)]",
                    )}
                  >
                    {hasBookingCommission
                      ? "Passenger price"
                      : "Seat price"}
                  </p>

                  <div className="mt-2">
                    <JourneyPrice
                      pricing={pricing}
                      bookingCommission={bookingCommission}
                    />
                  </div>
                </div>
              </div>
            </div>

            <div
              className={cn(
                "flex",
                "w-fit",
                "shrink-0",
                "items-center",
                "gap-2",
                "rounded-full",
                "border",
                "border-[var(--success)]/20",
                "bg-[var(--success-soft)]",
                "px-3",
                "py-2",
                "text-xs",
                "font-semibold",
                "text-[var(--success)]",
              )}
            >
              <CheckCircle2
                aria-hidden="true"
                className="size-3.5"
              />

              <span>Published price</span>
            </div>
          </div>
        </div>

        {/* ----------------------------------------------------------------- */}
        {/* Clarification                                                     */}
        {/* ----------------------------------------------------------------- */}

        <div
          className={cn(
            "mt-3",
            "flex",
            "items-start",
            "gap-2.5",
            "px-1",
          )}
        >
          <Banknote
            aria-hidden="true"
            className={cn(
              "mt-0.5",
              "size-3.5",
              "shrink-0",
              "text-[var(--brand)]",
            )}
          />

          <p
            className={cn(
              "text-xs",
              "leading-5",
              "text-[var(--foreground-muted)]",
            )}
          >
            {hasBookingCommission
              ? "The total includes the provider's published fare and the applicable booking commission per seat."
              : "This is the published cost-sharing amount for a seat on this Journey."}
          </p>
        </div>
      </div>
    </section>
  );
}

export default JourneyPricing;
