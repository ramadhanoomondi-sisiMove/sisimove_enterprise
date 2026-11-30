
import {
  ADMIN_DISBURSEMENT_STATUS,
  type AdminDisbursement,
  type AdminDisbursementStatus,
} from '@/features/admin/finance/disbursements/models';

import { DisbursementStatusBadge } from '../shared';

import { cn } from '@/foundation/utils/cn';

const STATUS_ORDER: readonly AdminDisbursementStatus[] = [
  ADMIN_DISBURSEMENT_STATUS.PENDING,
  ADMIN_DISBURSEMENT_STATUS.PROCESSING,
  ADMIN_DISBURSEMENT_STATUS.COMPLETED,
  ADMIN_DISBURSEMENT_STATUS.FAILED,
  ADMIN_DISBURSEMENT_STATUS.CANCELLED,
];

const STATUS_LABELS: Record<AdminDisbursementStatus, string> = {
  [ADMIN_DISBURSEMENT_STATUS.PENDING]: 'Pending',
  [ADMIN_DISBURSEMENT_STATUS.PROCESSING]: 'Processing',
  [ADMIN_DISBURSEMENT_STATUS.COMPLETED]: 'Completed',
  [ADMIN_DISBURSEMENT_STATUS.FAILED]: 'Failed',
  [ADMIN_DISBURSEMENT_STATUS.CANCELLED]: 'Cancelled',
};

const STATUS_BAR_CLASSES: Record<AdminDisbursementStatus, string> = {
  [ADMIN_DISBURSEMENT_STATUS.PENDING]: 'bg-[var(--warning)]',
  [ADMIN_DISBURSEMENT_STATUS.PROCESSING]: 'bg-[var(--brand)]',
  [ADMIN_DISBURSEMENT_STATUS.COMPLETED]: 'bg-[var(--success)]',
  [ADMIN_DISBURSEMENT_STATUS.FAILED]: 'bg-[var(--danger)]',
  [ADMIN_DISBURSEMENT_STATUS.CANCELLED]: 'bg-[var(--foreground-muted)]',
};

export interface DisbursementStatusDistributionProps {
  disbursements: readonly AdminDisbursement[];
  className?: string;
}

export function DisbursementStatusDistribution({
  disbursements,
  className,
}: DisbursementStatusDistributionProps) {
  const total = disbursements.length;

  const counts = STATUS_ORDER.map((status) => ({
    status,
    count: disbursements.filter(
      (disbursement) => disbursement.status === status,
    ).length,
  }));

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
          Status distribution
        </h2>
        <p className="mt-1 text-sm text-[var(--foreground-muted)]">
          Breakdown across {total} loaded disbursements
        </p>
      </div>

      {total === 0 ? (
        <p className="text-sm text-[var(--foreground-muted)]">
          No loaded disbursements to display.
        </p>
      ) : (
        <>
          <div
            className="flex h-3 w-full overflow-hidden rounded-full bg-[var(--background-subtle)]"
            role="img"
            aria-label="Disbursement status distribution"
          >
            {counts.map(({ status, count }) => {
              const percentage = (count / total) * 100;

              return count > 0 ? (
                <div
                  key={status}
                  className={STATUS_BAR_CLASSES[status]}
                  style={{ width: `${percentage}%` }}
                  title={`${STATUS_LABELS[status]}: ${count}`}
                />
              ) : null;
            })}
          </div>

          <ul className="mt-5 space-y-3">
            {counts.map(({ status, count }) => (
              <li
                key={status}
                className="flex items-center justify-between gap-3"
              >
                <div className="flex min-w-0 items-center gap-2">
                  <DisbursementStatusBadge status={status} />
                </div>

                <div className="flex shrink-0 items-center gap-3 text-sm">
                  <span className="tabular-nums text-[var(--foreground)]">
                    {count}
                  </span>
                  <span className="w-12 text-right tabular-nums text-[var(--foreground-muted)]">
                    {((count / total) * 100).toFixed(1)}%
                  </span>
                </div>
              </li>
            ))}
          </ul>
        </>
      )}
    </section>
  );
}

export default DisbursementStatusDistribution;
