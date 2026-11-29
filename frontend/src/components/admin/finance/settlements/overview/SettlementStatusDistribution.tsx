
import type { AdminSettlementStatus } from '@/features/admin/finance/settlements';

import { SettlementSectionHeader } from '../layout';

// -----------------------------------------------------------------------------
// sisiMove Admin — Settlement Status Distribution
// -----------------------------------------------------------------------------
//
// Responsibilities:
// - Show settlement counts grouped by lifecycle status.
// - Visualize each status count as a proportion of the supplied collection.
//
// Architecture:
// - Receives status counts from the overview.
// - Does not determine lifecycle eligibility or transitions.
// -----------------------------------------------------------------------------

const STATUS_PRESENTATION: Record<
  AdminSettlementStatus,
  { readonly label: string; readonly color: string }
> = {
  PENDING: {
    label: 'Pending',
    color: 'var(--warning)',
  },
  PROCESSING: {
    label: 'Processing',
    color: 'var(--brand)',
  },
  COMPLETED: {
    label: 'Completed',
    color: 'var(--success)',
  },
  FAILED: {
    label: 'Failed',
    color: 'var(--danger)',
  },
  CANCELLED: {
    label: 'Cancelled',
    color: 'var(--foreground-muted)',
  },
};

export interface SettlementStatusCount {
  readonly status: AdminSettlementStatus;
  readonly count: number;
}

export interface SettlementStatusDistributionProps {
  readonly distribution: readonly SettlementStatusCount[];
  readonly total: number;
  readonly className?: string;
}

export function SettlementStatusDistribution({
  distribution,
  total,
  className,
}: SettlementStatusDistributionProps) {
  return (
    <section
      className={[
        'rounded-[var(--radius-lg)] border border-[var(--border)]',
        'bg-[var(--surface)] p-4 sm:p-5',
        className,
      ].filter(Boolean).join(' ')}
    >
      <SettlementSectionHeader
        title="Status distribution"
        description="Settlement records grouped by their current lifecycle status."
      />

      <div className="mt-5 space-y-4">
        {distribution.map(({ status, count }) => {
          const presentation = STATUS_PRESENTATION[status];
          const percentage = total > 0
            ? (count / total) * 100
            : 0;

          return (
            <div key={status}>
              <div className="mb-2 flex items-center justify-between gap-3">
                <span className="text-sm text-[var(--foreground)]">
                  {presentation.label}
                </span>

                <span className="text-sm tabular-nums text-[var(--foreground-secondary)]">
                  {count.toLocaleString()}
                  <span className="ml-2 text-xs text-[var(--foreground-muted)]">
                    {percentage.toFixed(1)}%
                  </span>
                </span>
              </div>

              <div
                className="h-2 overflow-hidden rounded-full bg-[var(--surface-muted)]"
                role="progressbar"
                aria-label={`${presentation.label} settlements`}
                aria-valuemin={0}
                aria-valuemax={total}
                aria-valuenow={count}
              >
                <div
                  className="h-full rounded-full transition-[width]"
                  style={{
                    width: `${percentage}%`,
                    backgroundColor: presentation.color,
                  }}
                />
              </div>
            </div>
          );
        })}
      </div>

      {total === 0 ? (
        <p className="mt-4 text-sm text-[var(--foreground-muted)]">
          No settlement records are available for this distribution.
        </p>
      ) : null}
    </section>
  );
}
