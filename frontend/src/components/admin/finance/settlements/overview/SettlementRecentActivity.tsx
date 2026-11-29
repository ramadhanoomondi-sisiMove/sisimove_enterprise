
import type { AdminSettlement } from '@/features/admin/finance/settlements';

import {
  SettlementAmount,
  SettlementDate,
  SettlementPublicId,
  SettlementStatusBadge,
} from '../shared';

import { SettlementSectionHeader } from '../layout';

// -----------------------------------------------------------------------------
// sisiMove Admin — Settlement Recent Activity
// -----------------------------------------------------------------------------
//
// Responsibilities:
// - Display recently updated settlement records.
// - Present public IDs, lifecycle status, amount and update timestamp.
//
// Architecture:
// - Sorts the supplied collection by updatedAt.
// - Does not fetch data or generate navigation routes.
// -----------------------------------------------------------------------------

export interface SettlementRecentActivityProps {
  readonly settlements: readonly AdminSettlement[];
  readonly limit?: number;
  readonly className?: string;
}

export function SettlementRecentActivity({
  settlements,
  limit = 5,
  className,
}: SettlementRecentActivityProps) {
  const recentSettlements = [...settlements]
    .sort(
      (a, b) =>
        Date.parse(b.updatedAt) - Date.parse(a.updatedAt),
    )
    .slice(0, Math.max(0, limit));

  return (
    <section
      className={[
        'rounded-[var(--radius-lg)] border border-[var(--border)]',
        'bg-[var(--surface)] p-4 sm:p-5',
        className,
      ].filter(Boolean).join(' ')}
    >
      <SettlementSectionHeader
        title="Recent activity"
        description="Settlement records ordered by their latest update."
      />

      {recentSettlements.length === 0 ? (
        <p className="mt-5 text-sm text-[var(--foreground-muted)]">
          No recent settlement activity is available.
        </p>
      ) : (
        <ul className="mt-4 divide-y divide-[var(--border-subtle)]">
          {recentSettlements.map((settlement) => (
            <li
              key={settlement.publicId}
              className="flex flex-col gap-3 py-4 first:pt-0 last:pb-0 sm:flex-row sm:items-center sm:justify-between"
            >
              <div className="min-w-0 space-y-2">
                <SettlementPublicId value={settlement.publicId} />

                <div className="flex flex-wrap items-center gap-2">
                  <SettlementStatusBadge status={settlement.status} />

                  <SettlementDate
                    value={settlement.updatedAt}
                    includeTime
                  />
                </div>
              </div>

              <div className="sm:text-right">
                <SettlementAmount
                  amount={settlement.totalAmount}
                  currency={settlement.currency}
                />
              </div>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
