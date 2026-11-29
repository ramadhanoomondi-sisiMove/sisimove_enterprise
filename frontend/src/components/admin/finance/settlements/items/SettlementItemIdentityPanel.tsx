
import type {
  AdminSettlementItem,
} from '@/features/admin/finance/settlements';

import {
  SettlementItemStatusBadge,
  SettlementPublicId,
} from '../shared';

// -----------------------------------------------------------------------------
// sisiMove Admin — Settlement Item Identity Panel
// -----------------------------------------------------------------------------

export interface SettlementItemIdentityPanelProps {
  readonly item: AdminSettlementItem;
}

export function SettlementItemIdentityPanel({
  item,
}: SettlementItemIdentityPanelProps) {
  return (
    <section className="space-y-4 rounded-[var(--radius-lg)] border border-[var(--border-subtle)] p-5">
      <h2 className="text-base font-semibold text-[var(--foreground)]">
        Item Identity
      </h2>

      <dl className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="space-y-1">
          <dt className="text-xs text-[var(--foreground-muted)]">
            Item Public ID
          </dt>
          <dd>
            <SettlementPublicId value={item.publicId} />
          </dd>
        </div>

        <div className="space-y-1">
          <dt className="text-xs text-[var(--foreground-muted)]">
            Settlement Public ID
          </dt>
          <dd>
            <SettlementPublicId value={item.settlementPublicId} />
          </dd>
        </div>

        <div className="space-y-1">
          <dt className="text-xs text-[var(--foreground-muted)]">
            Status
          </dt>
          <dd>
            <SettlementItemStatusBadge status={item.status} size="md" />
          </dd>
        </div>

        <div className="space-y-1">
          <dt className="text-xs text-[var(--foreground-muted)]">
            Currency
          </dt>
          <dd className="text-sm font-medium text-[var(--foreground)]">
            {item.currency}
          </dd>
        </div>
      </dl>
    </section>
  );
}
