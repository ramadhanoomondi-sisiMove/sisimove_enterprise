
import { Card } from '@/components/ui';

import {
  AdminIdentityStatus,
} from '@/features/admin/access-control/identities/models';

import { IdentityStatusBadge } from '../shared';

export interface IdentityStatusDistributionItem {
  readonly status: AdminIdentityStatus;
  readonly count: number;
  readonly percentage: number;
}

interface IdentityStatusDistributionProps {
  readonly items: readonly IdentityStatusDistributionItem[];
  readonly total: number;
}

const STATUS_ORDER: readonly AdminIdentityStatus[] = [
  AdminIdentityStatus.PENDING,
  AdminIdentityStatus.ACTIVE,
  AdminIdentityStatus.SUSPENDED,
  AdminIdentityStatus.CLOSED,
];

const STATUS_BAR_CLASSES: Record<AdminIdentityStatus, string> = {
  [AdminIdentityStatus.PENDING]: 'bg-[var(--warning)]',
  [AdminIdentityStatus.ACTIVE]: 'bg-[var(--success)]',
  [AdminIdentityStatus.SUSPENDED]: 'bg-[var(--danger)]',
  [AdminIdentityStatus.CLOSED]: 'bg-[var(--foreground-subtle)]',
};

export function IdentityStatusDistribution({
  items,
  total,
}: IdentityStatusDistributionProps) {
  const orderedItems = STATUS_ORDER.map((status) => {
    return (
      items.find((item) => item.status === status) ?? {
        status,
        count: 0,
        percentage: 0,
      }
    );
  });

  return (
    <Card padding="lg">
      <div className="flex flex-col gap-5">
        <div>
          <h3 className="text-base font-semibold text-[var(--foreground)]">
            Status distribution
          </h3>

          <p className="mt-1 text-sm text-[var(--foreground-muted)]">
            Distribution across the currently loaded identity records.
          </p>
        </div>

        <div className="flex h-3 w-full overflow-hidden rounded-full bg-[var(--background-muted)]">
          {total > 0 &&
            orderedItems.map((item) => (
              <div
                key={item.status}
                className={STATUS_BAR_CLASSES[item.status]}
                style={{
                  width: `${Math.max(0, Math.min(100, item.percentage))}%`,
                }}
                title={`${item.status}: ${item.count}`}
              />
            ))}
        </div>

        <div className="space-y-3">
          {orderedItems.map((item) => (
            <div
              key={item.status}
              className="flex flex-wrap items-center justify-between gap-3"
            >
              <div className="flex items-center gap-3">
                <IdentityStatusBadge status={item.status} />
              </div>

              <div className="flex items-center gap-3">
                <span className="text-sm font-semibold tabular-nums text-[var(--foreground)]">
                  {item.count.toLocaleString('en-KE')}
                </span>

                <span className="w-12 text-right text-xs tabular-nums text-[var(--foreground-muted)]">
                  {item.percentage.toFixed(1)}%
                </span>
              </div>
            </div>
          ))}
        </div>

        <div className="border-t border-[var(--border-subtle)] pt-3">
          <div className="flex items-center justify-between">
            <span className="text-sm text-[var(--foreground-muted)]">
              Loaded records
            </span>

            <span className="text-sm font-semibold tabular-nums text-[var(--foreground)]">
              {total.toLocaleString('en-KE')}
            </span>
          </div>
        </div>
      </div>
    </Card>
  );
}

export default IdentityStatusDistribution;
