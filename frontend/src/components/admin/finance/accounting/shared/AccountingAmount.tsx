
import {
  formatCurrency,
  formatCurrencyMinorUnits,
} from '@/foundation/formatters/currency';

export type AccountingAmountUnit = 'major' | 'minor';

export interface AccountingAmountProps {
  readonly amount: number;
  readonly currency?: string;
  readonly unit?: AccountingAmountUnit;
  readonly className?: string;
}

export function AccountingAmount({
  amount,
  currency = 'KES',
  unit = 'major',
  className,
}: AccountingAmountProps) {
  const formattedAmount =
    unit === 'minor'
      ? formatCurrencyMinorUnits(amount, currency)
      : formatCurrency(amount, currency);

  return (
    <span
      className={[
        'whitespace-nowrap tabular-nums',
        'text-sm font-medium text-[var(--foreground)]',
        className,
      ].filter(Boolean).join(' ')}
    >
      {formattedAmount}
    </span>
  );
}
