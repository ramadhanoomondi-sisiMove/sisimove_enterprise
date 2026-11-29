
import type {
  AdminSettlementItem,
} from '@/features/admin/finance/settlements';

import {
  SettlementDate,
  SettlementPublicId,
} from '../shared';

// -----------------------------------------------------------------------------
// sisiMove Admin — Settlement Item Audit Information
// -----------------------------------------------------------------------------

export interface SettlementItemAuditInformationProps {
  readonly item: AdminSettlementItem;
}

export function SettlementItemAuditInformation({
  item,
}: SettlementItemAuditInformationProps) {
  return (
    <section className="space-y-4 rounded-[var(--radius-lg)] border border-[var(--border-subtle)] p-5">
      <h2 className="text-base font-semibold text-[var(--foreground)]">
        Audit Information
      </h2>

      <dl className="space-y-4">
        <div className="space-y-1">
          <dt className="text-xs text-[var(--foreground-muted)]">
            Item Public ID
          </dt>
          <dd>
            <SettlementPublicId value={item.publicId} />
          </dd>
        </div>

        <div className="flex items-center justify-between gap-4">
          <dt className="text-sm text-[var(--foreground-secondary)]">
            Created
          </dt>
          <dd>
            <SettlementDate value={item.createdAt} includeTime />
          </dd>
        </div>

        <div className="flex items-center justify-between gap-4">
          <dt className="text-sm text-[var(--foreground-secondary)]">
            Last Updated
          </dt>
          <dd>
            <SettlementDate value={item.updatedAt} includeTime />
          </dd>
        </div>
      </dl>
    </section>
  );
}
