
import type {
  AdminSettlementItem,
} from '@/features/admin/finance/settlements';

import {
  SettlementItemStatusBadge,
} from '../shared';

// -----------------------------------------------------------------------------
// sisiMove Admin — Settlement Item Lifecycle Panel
// -----------------------------------------------------------------------------

export interface SettlementItemLifecyclePanelProps {
  readonly item: AdminSettlementItem;
}

export function SettlementItemLifecyclePanel({
  item,
}: SettlementItemLifecyclePanelProps) {
  return (
    <section className="space-y-4 rounded-[var(--radius-lg)] border border-[var(--border-subtle)] p-5">
      <h2 className="text-base font-semibold text-[var(--foreground)]">
        Lifecycle
      </h2>

      <dl className="space-y-4">
        <div className="flex items-center justify-between gap-4">
          <dt className="text-sm text-[var(--foreground-secondary)]">
            Current Status
          </dt>
          <dd>
            <SettlementItemStatusBadge status={item.status} size="md" />
          </dd>
        </div>

        <div className="flex items-center justify-between gap-4">
          <dt className="text-sm text-[var(--foreground-secondary)]">
            Pending
          </dt>
          <dd className="text-sm text-[var(--foreground)]">
            {item.isPending ? 'Yes' : 'No'}
          </dd>
        </div>

        <div className="flex items-center justify-between gap-4">
          <dt className="text-sm text-[var(--foreground-secondary)]">
            Allocated
          </dt>
          <dd className="text-sm text-[var(--foreground)]">
            {item.isAllocated ? 'Yes' : 'No'}
          </dd>
        </div>

        <div className="flex items-center justify-between gap-4">
          <dt className="text-sm text-[var(--foreground-secondary)]">
            Settled
          </dt>
          <dd className="text-sm text-[var(--foreground)]">
            {item.isSettled ? 'Yes' : 'No'}
          </dd>
        </div>

        <div className="flex items-center justify-between gap-4">
          <dt className="text-sm text-[var(--foreground-secondary)]">
            Cancelled
          </dt>
          <dd className="text-sm text-[var(--foreground)]">
            {item.isCancelled ? 'Yes' : 'No'}
          </dd>
        </div>

        <div className="flex items-center justify-between gap-4">
          <dt className="text-sm text-[var(--foreground-secondary)]">
            Terminal
          </dt>
          <dd className="text-sm text-[var(--foreground)]">
            {item.isTerminal ? 'Yes' : 'No'}
          </dd>
        </div>
      </dl>
    </section>
  );
}
