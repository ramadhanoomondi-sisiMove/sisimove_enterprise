
import type {
  AdminSettlementAllocation,
} from '@/features/admin/finance/settlements';

import {
  SettlementEmptyState,
} from '../shared';

import {
  SettlementAllocationTableRow,
} from './SettlementAllocationTableRow';

// -----------------------------------------------------------------------------
// sisiMove Admin — Settlement Allocation Table
// -----------------------------------------------------------------------------
//
// Responsibilities:
// - Render allocation records in a tabular layout.
// - Delegate individual rows to SettlementAllocationTableRow.
// - Remain presentation-only.
// -----------------------------------------------------------------------------

export interface SettlementAllocationTableProps {
  readonly allocations: readonly AdminSettlementAllocation[];
  readonly className?: string;
}

export function SettlementAllocationTable({
  allocations,
  className,
}: SettlementAllocationTableProps) {
  if (allocations.length === 0) {
    return (
      <SettlementEmptyState
        title="No allocations found"
        description="There are no allocation records to display."
      />
    );
  }

  return (
    <div
      className={[
        'overflow-x-auto rounded-[var(--radius-md)] border border-[var(--border-subtle)]',
        className,
      ].filter(Boolean).join(' ')}
    >
      <table className="w-full min-w-[760px] border-collapse text-left">
        <thead className="bg-[var(--surface-secondary)]">
          <tr>
            <th className="px-4 py-3 text-xs font-semibold text-[var(--foreground-secondary)]">
              Allocation
            </th>
            <th className="px-4 py-3 text-xs font-semibold text-[var(--foreground-secondary)]">
              Type
            </th>
            <th className="px-4 py-3 text-xs font-semibold text-[var(--foreground-secondary)]">
              Amount
            </th>
            <th className="px-4 py-3 text-xs font-semibold text-[var(--foreground-secondary)]">
              Transaction
            </th>
            <th className="px-4 py-3 text-xs font-semibold text-[var(--foreground-secondary)]">
              Created
            </th>
          </tr>
        </thead>

        <tbody className="divide-y divide-[var(--border-subtle)]">
          {allocations.map((allocation) => (
            <SettlementAllocationTableRow
              key={allocation.publicId}
              allocation={allocation}
            />
          ))}
        </tbody>
      </table>
    </div>
  );
}
