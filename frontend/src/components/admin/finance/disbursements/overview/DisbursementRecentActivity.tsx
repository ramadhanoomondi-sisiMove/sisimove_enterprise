
import type { AdminDisbursement } from '@/features/admin/finance/disbursements/models';

import {
  DisbursementAmount,
  DisbursementDate,
  DisbursementPublicId,
  DisbursementStatusBadge,
} from '../shared';

import { cn } from '@/foundation/utils/cn';

export interface DisbursementRecentActivityProps {
  disbursements: readonly AdminDisbursement[];
  limit?: number;
  className?: string;
}

export function DisbursementRecentActivity({
  disbursements,
  limit = 5,
  className,
}: DisbursementRecentActivityProps) {
  const recentDisbursements = [...disbursements]
    .sort(
      (first, second) =>
        new Date(second.requestedAt).getTime() -
        new Date(first.requestedAt).getTime(),
    )
    .slice(0, Math.max(0, limit));

  return (
    <section
      className={cn(
        'rounded-[var(--radius-lg)] border border-[var(--border)]',
        'bg-[var(--background)] p-5',
        className,
      )}
    >
      <div className="mb-5">
        <h2 className="text-base font-semibold text-[var(--foreground)]">
          Recent activity
        </h2>
        <p className="mt-1 text-sm text-[var(--foreground-muted)]">
          Latest requests among the loaded disbursements
        </p>
      </div>

      {recentDisbursements.length === 0 ? (
        <p className="text-sm text-[var(--foreground-muted)]">
          No recent disbursement activity.
        </p>
      ) : (
        <ul className="divide-y divide-[var(--border-subtle)]">
          {recentDisbursements.map((disbursement) => (
            <li
              key={disbursement.publicId}
              className="flex flex-col gap-3 py-4 first:pt-0 last:pb-0 sm:flex-row sm:items-center sm:justify-between"
            >
              <div className="min-w-0 space-y-2">
                <DisbursementPublicId
                  publicId={disbursement.publicId}
                />

                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[var(--foreground-muted)]">
                  <span>{disbursement.destination.type.replaceAll('_', ' ')}</span>
                  <DisbursementDate value={disbursement.requestedAt} />
                </div>
              </div>

              <div className="flex shrink-0 items-center justify-between gap-3 sm:flex-col sm:items-end">
                <DisbursementAmount
                  amount={disbursement.amount}
                  currency={disbursement.currency}
                  className="text-sm font-semibold text-[var(--foreground)]"
                />

                <DisbursementStatusBadge status={disbursement.status} />
              </div>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

export default DisbursementRecentActivity;
