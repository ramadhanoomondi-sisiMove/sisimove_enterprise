
import type {
  AdminSettlementItem,
} from '@/features/admin/finance/settlements';

import {
  SettlementAllocationTable,
} from '../allocations';

import {
  SettlementEmptyState,
} from '../shared';

// -----------------------------------------------------------------------------
// sisiMove Admin — Settlement Item Allocations Panel
// -----------------------------------------------------------------------------

export interface SettlementItemAllocationsPanelProps {
  readonly item: AdminSettlementItem;
}

export function SettlementItemAllocationsPanel({
  item,
}: SettlementItemAllocationsPanelProps) {
  return (
    <section className="space-y-4 rounded-[var(--radius-lg)] border border-[var(--border-subtle)] p-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="space-y-1">
          <h2 className="text-base font-semibold text-[var(--foreground)]">
            Allocations
          </h2>

          <p className="text-sm text-[var(--foreground-secondary)]">
            Allocation records associated with this settlement item.
          </p>
        </div>

        <span className="text-sm text-[var(--foreground-secondary)]">
          {item.allocationCount} {item.allocationCount === 1 ? 'record' : 'records'}
        </span>
      </div>

      {item.allocations.length > 0 ? (
        <SettlementAllocationTable
          allocations={item.allocations}
        />
      ) : (
        <SettlementEmptyState
          title="No allocations recorded"
          description="This settlement item does not currently contain any allocation records."
        />
      )}
    </section>
  );
}
