
/**
 * -----------------------------------------------------------------------------
 * sisiMove Admin — Disbursement Currency
 * -----------------------------------------------------------------------------
 *
 * Presents the currency code supplied by the backend.
 *
 * No currency conversion or exchange-rate lookup is performed.
 * -----------------------------------------------------------------------------
 */

import { cn } from '@/foundation/utils/cn';

// =============================================================================
// Component
// =============================================================================

export interface DisbursementCurrencyProps {
  readonly currency: string;
  readonly className?: string;
}

export function DisbursementCurrency({
  currency,
  className,
}: DisbursementCurrencyProps) {
  return (
    <span
      className={cn(
        'text-xs',
        'font-medium',
        'uppercase',
        'tracking-wide',
        'text-[var(--foreground-muted)]',
        className,
      )}
    >
      {currency}
    </span>
  );
}
