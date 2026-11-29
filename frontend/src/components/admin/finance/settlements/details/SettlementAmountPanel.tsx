
import type {
  AdminSettlement,
} from '@/features/admin/finance/settlements';

import {
  SettlementAmount,
} from '../shared';

// -----------------------------------------------------------------------------
// sisiMove Admin — Settlement Amount Panel
// -----------------------------------------------------------------------------
//
// Responsibilities:
// - Display settlement total amount.
// - Display allocated and remaining amounts.
//
// Architecture:
// - Uses monetary values supplied by the settlement aggregate.
// - Does not recalculate financial balances.
// - SettlementAmount handles minor-unit currency formatting.
// -----------------------------------------------------------------------------

export interface SettlementAmountPanelProps {
  readonly settlement: AdminSettlement;
  readonly className?: string;
}

export function SettlementAmountPanel({
  settlement,
  className,
}: SettlementAmountPanelProps) {
  return (
    <section
      aria-labelledby="settlement-amount-heading"
      className={[
        'space-y-4 rounded-[var(--radius-lg)]',
        'border border-[var(--border)] bg-[var(--surface)] p-5',
        className,
      ].filter(Boolean).join(' ')}
    >
      <div>
        <h2
          id="settlement-amount-heading"
          className="text-base font-semibold text-foreground"
        >
          Settlement Amounts
        </h2>

        <p className="mt-1 text-sm text-[var(--foreground-muted)]">
          Financial allocation and outstanding balance.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">

        <div className="space-y-2">
          <p className="text-xs font-medium uppercase tracking-wide text-[var(--foreground-muted)]">
            Total amount
          </p>

          <div className="text-lg font-semibold text-foreground">
            <SettlementAmount
              amount={settlement.totalAmount}
              currency={settlement.currency}
            />
          </div>
        </div>

        <div className="space-y-2">
          <p className="text-xs font-medium uppercase tracking-wide text-[var(--foreground-muted)]">
            Allocated
          </p>

          <div className="text-lg font-semibold text-foreground">
            <SettlementAmount
              amount={settlement.allocatedAmount}
              currency={settlement.currency}
            />
          </div>
        </div>

        <div className="space-y-2">
          <p className="text-xs font-medium uppercase tracking-wide text-[var(--foreground-muted)]">
            Remaining
          </p>

          <div className="text-lg font-semibold text-foreground">
            <SettlementAmount
              amount={settlement.remainingAmount}
              currency={settlement.currency}
            />
          </div>
        </div>

      </div>
    </section>
  );
}
