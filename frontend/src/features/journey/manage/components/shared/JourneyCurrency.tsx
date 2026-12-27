
/**
 * -----------------------------------------------------------------------------
 * sisiMove — Journey Currency
 * -----------------------------------------------------------------------------
 *
 * Responsibilities:
 * - Display Journey monetary values consistently.
 * - Format amounts using the native Intl.NumberFormat API.
 * - Support configurable currency and locale.
 * - Handle missing and invalid amounts safely.
 *
 * Architecture:
 * - Presentation only.
 * - Does not perform currency conversion.
 * - Does not introduce external dependencies.
 *
 * -----------------------------------------------------------------------------
 */

import type {
  HTMLAttributes,
} from 'react';

// =============================================================================
// Types
// =============================================================================

export interface JourneyCurrencyProps
  extends Omit<HTMLAttributes<HTMLSpanElement>, 'children'> {
  /**
   * Monetary amount to display.
   */
  readonly amount: number | null | undefined;

  /**
   * ISO 4217 currency code.
   *
   * Defaults to KES.
   */
  readonly currency?: string;

  /**
   * Locale used for currency formatting.
   *
   * Defaults to en-KE.
   */
  readonly locale?: string;

  /**
   * Text displayed when the amount is unavailable or invalid.
   */
  readonly fallback?: string;
}

// =============================================================================
// Formatting
// =============================================================================

function formatCurrency(
  amount: number,
  currency: string,
  locale: string,
): string {
  return new Intl.NumberFormat(
    locale,
    {
      style: 'currency',
      currency,
      currencyDisplay: 'symbol',
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    },
  ).format(amount);
}

// =============================================================================
// Component
// =============================================================================

export function JourneyCurrency({
  amount,
  currency = 'KES',
  locale = 'en-KE',
  fallback = '—',
  className,
  ...props
}: JourneyCurrencyProps) {
  const isValidAmount =
    typeof amount === 'number' &&
    Number.isFinite(amount);

  if (!isValidAmount) {
    return (
      <span
        {...props}
        className={[
          'text-[var(--foreground-muted)]',
          className,
        ]
          .filter(Boolean)
          .join(' ')}
      >
        {fallback}
      </span>
    );
  }

  const formattedAmount = formatCurrency(
    amount,
    currency,
    locale,
  );

  return (
    <span
      {...props}
      className={[
        'font-medium',
        'tabular-nums',
        'text-[var(--foreground)]',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
    >
      {formattedAmount}
    </span>
  );
}
