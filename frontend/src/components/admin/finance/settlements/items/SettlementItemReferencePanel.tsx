
import type {
  AdminSettlementItem,
} from '@/features/admin/finance/settlements';

import {
  SettlementPublicId,
} from '../shared';

// -----------------------------------------------------------------------------
// sisiMove Admin — Settlement Item Reference Panel
// -----------------------------------------------------------------------------
//
// The reference type and public ID identify the business record associated
// with this settlement item. No destination route is assumed.
// -----------------------------------------------------------------------------

export interface SettlementItemReferencePanelProps {
  readonly item: AdminSettlementItem;
}

export function SettlementItemReferencePanel({
  item,
}: SettlementItemReferencePanelProps) {
  return (
    <section className="space-y-4 rounded-[var(--radius-lg)] border border-[var(--border-subtle)] p-5">
      <h2 className="text-base font-semibold text-[var(--foreground)]">
        Business Reference
      </h2>

      <dl className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="space-y-1">
          <dt className="text-xs text-[var(--foreground-muted)]">
            Reference Type
          </dt>
          <dd className="text-sm font-medium text-[var(--foreground)]">
            {item.referenceType}
          </dd>
        </div>

        <div className="space-y-1">
          <dt className="text-xs text-[var(--foreground-muted)]">
            Reference Public ID
          </dt>
          <dd>
            <SettlementPublicId value={item.referencePublicId} />
          </dd>
        </div>
      </dl>
    </section>
  );
}
