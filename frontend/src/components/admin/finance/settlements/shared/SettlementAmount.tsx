import {
  formatCurrency,
} from '@/foundation/formatters/currency';

// -----------------------------------------------------------------------------
// sisiMove Admin — Settlement Amount
// -----------------------------------------------------------------------------
//
// Settlement amounts supplied to this component are expressed in major
// currency units.
//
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
      {formatCurrency(amount, currency)}
    </span>
  );
}