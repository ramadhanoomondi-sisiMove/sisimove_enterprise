
// -----------------------------------------------------------------------------
// sisiMove — Journey Create Price
// -----------------------------------------------------------------------------
//
// Presentation-only creation step for collecting Journey pricing.
//
// Responsibilities:
// - collect the passenger cost-sharing amount per seat;
// - collect the currency;
// - emit primitive string values through onChange;
// - explain that the entered amount is the base passenger contribution.
//
// The parent JourneyCreateForm owns:
// - amount validation and numeric conversion;
// - currency validation;
// - attachJourneyPricing();
// - persistence errors;
// - navigation to the next creation step.
//
// Amount intentionally remains a string here. This prevents presentation
// concerns such as incomplete decimal input from being converted prematurely.
//
// Pricing boundary:
// - the provider enters the base cost-sharing amount per seat;
// - booking commission is configured and managed by the Commercial domain;
// - the public Journey projection displays the applicable commission preview;
// - this component does not calculate commissions, booking totals, or fees.
//
// -----------------------------------------------------------------------------

import { Input } from "@/components/ui/input";
import { cn } from "@/foundation/utils/cn";

// -----------------------------------------------------------------------------
// Values
// -----------------------------------------------------------------------------

export interface JourneyCreatePriceValues {
  readonly amount: string;
  readonly currency: string;
}

// -----------------------------------------------------------------------------
// Props
// -----------------------------------------------------------------------------

export interface JourneyCreatePriceProps {
  readonly values: JourneyCreatePriceValues;
  readonly onChange: (
    field: keyof JourneyCreatePriceValues,
    value: string,
  ) => void;
  readonly disabled?: boolean;
  readonly className?: string;
}

// -----------------------------------------------------------------------------
// Component
// -----------------------------------------------------------------------------

export function JourneyCreatePrice({
  values,
  onChange,
  disabled = false,
  className,
}: JourneyCreatePriceProps) {
  return (
    <section
      aria-labelledby="journey-create-price-title"
      className={cn("space-y-6", className)}
    >
      {/* ------------------------------------------------------------------- */}
      {/* Heading */}
      {/* ------------------------------------------------------------------- */}

      <div className="space-y-1">
        <h2
          id="journey-create-price-title"
          className="text-lg font-semibold text-[var(--foreground)]"
        >
          What will passengers contribute?
        </h2>

        <p className="text-sm text-[var(--foreground-secondary)]">
          Set the base cost-sharing amount for one passenger seat.
        </p>
      </div>

      {/* ------------------------------------------------------------------- */}
      {/* Pricing Fields */}
      {/* ------------------------------------------------------------------- */}

      <div className="space-y-5">
        <Input
          label="Amount per seat"
          value={values.amount}
          onChange={(event) =>
            onChange("amount", event.target.value)
          }
          placeholder="e.g. 1500"
          inputMode="decimal"
          disabled={disabled}
          autoComplete="off"
          helperText="Enter the base amount passengers contribute for one seat."
          fullWidth
        />

        <Input
          label="Currency"
          value={values.currency}
          onChange={(event) =>
            onChange("currency", event.target.value)
          }
          placeholder="KES"
          disabled={disabled}
          autoComplete="off"
          fullWidth
        />
      </div>

      {/* ------------------------------------------------------------------- */}
      {/* Commission Information */}
      {/* ------------------------------------------------------------------- */}

      <div className="rounded-lg border border-[var(--border)] bg-[var(--surface-secondary)] p-4">
        <p className="text-sm font-medium text-[var(--foreground)]">
          About booking charges
        </p>

        <p className="mt-1 text-sm text-[var(--foreground-secondary)]">
          The amount you enter is the base passenger contribution.
          Any applicable booking commission is displayed separately
          to passengers before they confirm their booking.
        </p>
      </div>
    </section>
  );
}
