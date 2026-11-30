
/**
 * -----------------------------------------------------------------------------
 * sisiMove Admin — Disbursement Amount
 * -----------------------------------------------------------------------------
 *
 * Presents a disbursement amount using the shared financial formatter.
 *
 * Backend Money amounts are represented in minor currency units.
 * No conversion or financial calculation is performed here.
 * -----------------------------------------------------------------------------
 */

import { formatCurrencyMinorUnits } from '@/foundation/formatters/currency';

import { cn } from '@/foundation/utils/cn';

// =============================================================================
// Component
// =============================================================================

export interface DisbursementAmountProps {
  readonly amount: number;
  readonly currency: string;
  readonly className?: string;
}

export function DisbursementAmount({
  amount,
  currency,
  className,
}: DisbursementAmountProps) {
  return (
    <span
      className={cn(
        'font-semibold',
        'tabular-nums',
        'text-[var(--foreground)]',
        className,
      )}
    >
      {formatCurrencyMinorUnits(amount, currency)}
    </span>
  );
}
