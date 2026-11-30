
import type { AdminDisbursement } from '@/features/admin/finance/disbursements/models';

import { formatCurrencyMinorUnits } from '@/foundation/formatters/currency';
import { cn } from '@/foundation/utils/cn';

export interface DisbursementAmountSummaryProps {
  disbursements: readonly AdminDisbursement[];
  className?: string;
}

export function DisbursementAmountSummary({
  disbursements,
  className,
}: DisbursementAmountSummaryProps) {
  const totalsByCurrency = new Map<string, number>();

  for (const disbursement of disbursements) {
    const currency = disbursement.currency.toUpperCase();

    totalsByCurrency.set(
      currency,
      (totalsByCurrency.get(currency) ?? 0) + disbursement.amount,
    );
  }

  const totals = [...totalsByCurrency.entries()].sort(
    ([currencyA], [currencyB]) => currencyA.localeCompare(currencyB),
  );

  return (
    <section
      className={cn(
        'rounded-[var(--radius-lg)] border border-[var(--border)]',
        'bg-[var(--background)] p-5',
        className,
      )}
    >
      <div className="mb-5">
        <h2 className="text-base font-semibold text-[var(--foreground)]">
          Disbursement amount summary
        </h2>
        <p className="mt-1 text-sm text-[var(--foreground-muted)]">
          Total value of the loaded disbursements, grouped by currency
        </p>
      </div>

      {totals.length === 0 ? (
        <p className="text-sm text-[var(--foreground-muted)]">
          No amount data available.
        </p>
      ) : (
        <ul className="space-y-4">
          {totals.map(([currency, amount]) => (
            <li
              key={currency}
              className="flex items-center justify-between gap-4"
            >
              <span className="text-sm font-medium text-[var(--foreground-secondary)]">
                {currency}
              </span>

              <span className="text-lg font-semibold tabular-nums text-[var(--foreground)]">
                {formatCurrencyMinorUnits(amount, currency)}
              </span>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

export default DisbursementAmountSummary;
