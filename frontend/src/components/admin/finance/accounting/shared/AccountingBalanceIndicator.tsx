
import { Badge } from '@/components/ui';

import { AccountingAmount } from './AccountingAmount';

export interface AccountingBalanceIndicatorProps {
  readonly isBalanced: boolean;
  readonly totalDebit: number;
  readonly totalCredit: number;
  readonly difference: number;
  readonly currency?: string;
  readonly amountUnit?: 'major' | 'minor';
  readonly showTotals?: boolean;
  readonly className?: string;
}

export function AccountingBalanceIndicator({
  isBalanced,
  totalDebit,
  totalCredit,
  difference,
  currency = 'KES',
  amountUnit = 'major',
  showTotals = true,
  className,
}: AccountingBalanceIndicatorProps) {
  return (
    <div
      className={[
        'space-y-3',
        className,
      ].filter(Boolean).join(' ')}
    >
      <Badge
        variant={isBalanced ? 'success' : 'danger'}
        size="sm"
      >
        {isBalanced ? 'Balanced' : 'Out of balance'}
      </Badge>

      {showTotals && (
        <dl className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          <div>
            <dt className="text-xs text-[var(--foreground-muted)]">
              Total debit
            </dt>
            <dd className="mt-1">
              <AccountingAmount
                amount={totalDebit}
                currency={currency}
                unit={amountUnit}
              />
            </dd>
          </div>

          <div>
            <dt className="text-xs text-[var(--foreground-muted)]">
              Total credit
            </dt>
            <dd className="mt-1">
              <AccountingAmount
                amount={totalCredit}
                currency={currency}
                unit={amountUnit}
              />
            </dd>
          </div>

          <div>
            <dt className="text-xs text-[var(--foreground-muted)]">
              Difference
            </dt>
            <dd className="mt-1">
              <AccountingAmount
                amount={difference}
                currency={currency}
                unit={amountUnit}
              />
            </dd>
          </div>
        </dl>
      )}
    </div>
  );
}
