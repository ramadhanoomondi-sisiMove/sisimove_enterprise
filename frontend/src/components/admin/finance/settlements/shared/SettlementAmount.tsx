
import {
  formatCurrencyMinorUnits,
} from '@/foundation/formatters/currency';

// -----------------------------------------------------------------------------
// sisiMove Admin — Settlement Amount
// -----------------------------------------------------------------------------
//
// Monetary amounts are supplied in integer minor currency units.
// Formatting and currency precision are delegated to the foundation formatter.
// -----------------------------------------------------------------------------

export interface SettlementAmountProps {
  readonly amount: number;
  readonly currency: string;
  readonly className?: string;
}

export function SettlementAmount({
  amount,
  currency,
  className,
}: SettlementAmountProps) {
  return (
    <span
      className={[
        'tabular-nums',
        'font-medium',
        'text-[var(--foreground)]',
        className,
      ].filter(Boolean).join(' ')}
    >
      {formatCurrencyMinorUnits(amount, currency)}
    </span>
  );
}
