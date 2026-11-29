
import type {
  AdminSettlement,
} from '@/features/admin/finance/settlements';

import {
  SettlementAmount,
} from '../shared';

// -----------------------------------------------------------------------------
// sisiMove Admin — Settlement Allocation Summary Panel
// -----------------------------------------------------------------------------
//
// Responsibilities:
// - Summarize allocation activity across settlement items.
// - Display item allocation and settlement counts.
//
// Architecture:
// - Uses allocation and lifecycle values supplied by the aggregate.
// - Derives collection counts for presentation only.
// - Does not create or modify allocations.
// -----------------------------------------------------------------------------

export interface SettlementAllocationSummaryPanelProps {
  readonly settlement: AdminSettlement;
  readonly className?: string;
}

export function SettlementAllocationSummaryPanel({
  settlement,
  className,
}: SettlementAllocationSummaryPanelProps) {
  const allocationCount = settlement.items.reduce(
    (total, item) => total + item.allocationCount,
    0,
  );

  const itemsWithAllocations = settlement.items.filter(
    (item) => item.hasAllocations,
  ).length;

  const allocatedItems = settlement.items.filter(
    (item) => item.isAllocated,
  ).length;

  const settledItems = settlement.items.filter(
    (item) => item.isSettled,
  ).length;

  const summaryItems = [
    {
      label: 'Total allocations',
      value: allocationCount,
    },
    {
      label: 'Items with allocations',
      value: itemsWithAllocations,
    },
    {
      label: 'Allocated items',
      value: allocatedItems,
    },
    {
      label: 'Settled items',
      value: settledItems,
    },
  ] as const;

  return (
    <section
      aria-labelledby="settlement-allocation-heading"
      className={[
        'space-y-4 rounded-[var(--radius-lg)]',
        'border border-[var(--border)] bg-[var(--surface)] p-5',
        className,
      ].filter(Boolean).join(' ')}
    >
      <div>
        <h2
          id="settlement-allocation-heading"
          className="text-base font-semibold text-foreground"
        >
          Allocation Summary
        </h2>

        <p className="mt-1 text-sm text-[var(--foreground-muted)]">
          Allocation activity across the settlement items.
        </p>
      </div>

      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {summaryItems.map((item) => (
          <div
            key={item.label}
            className="rounded-[var(--radius-md)] bg-[var(--surface-muted)] p-4"
          >
            <p className="text-xs font-medium text-[var(--foreground-muted)]">
              {item.label}
            </p>

            <p className="mt-2 text-2xl font-semibold tabular-nums text-foreground">
              {item.value.toLocaleString()}
            </p>
          </div>
        ))}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border-subtle)] pt-4">
        <span className="text-sm text-[var(--foreground-muted)]">
          Allocated settlement value
        </span>

        <span className="text-sm font-semibold text-foreground">
          <SettlementAmount
            amount={settlement.allocatedAmount}
            currency={settlement.currency}
          />
        </span>
      </div>
    </section>
  );
}
