
import type {
  AdminSettlementItem,
} from '@/features/admin/finance/settlements';

import {
  SettlementAmount,
} from '../shared';

// -----------------------------------------------------------------------------
// sisiMove Admin — Settlement Item Amount Panel
// -----------------------------------------------------------------------------

export interface SettlementItemAmountPanelProps {
  readonly item: AdminSettlementItem;
}

export function SettlementItemAmountPanel({
  item,
}: SettlementItemAmountPanelProps) {
  const amounts = [
    {
      label: 'Item Amount',
      amount: item.amount,
    },
    {
      label: 'Allocated Amount',
      amount: item.allocatedAmount,
    },
    {
      label: 'Remaining Amount',
      amount: item.remainingAmount,
    },
  ] as const;

  return (
    <section className="space-y-4 rounded-[var(--radius-lg)] border border-[var(--border-subtle)] p-5">
      <div className="flex items-center justify-between gap-3">
        <h2 className="text-base font-semibold text-[var(--foreground)]">
          Amount Summary
        </h2>

        <span className="text-xs text-[var(--foreground-muted)]">
          {item.currency}
        </span>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        {amounts.map(({ label, amount }) => (
          <div
            key={label}
            className="space-y-2 rounded-[var(--radius-md)] bg-[var(--surface-secondary)] p-4"
          >
            <p className="text-xs text-[var(--foreground-secondary)]">
              {label}
            </p>

            <p className="text-lg font-semibold text-[var(--foreground)]">
              <SettlementAmount
                amount={amount}
                currency={item.currency}
              />
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
