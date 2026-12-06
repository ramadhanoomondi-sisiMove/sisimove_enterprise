import { cn } from '@/foundation/utils/cn';

import {
  PermissionSectionHeader,
} from '../layout';

export interface PermissionStatusDistributionItem {
  readonly status: 'ACTIVE' | 'INACTIVE';
  readonly count: number;
  readonly percentage: number;
}

export interface PermissionStatusDistributionProps {
  readonly items: readonly PermissionStatusDistributionItem[];
  readonly total: number;
  readonly className?: string;
}

export function PermissionStatusDistribution({
  items,
  total,
  className,
}: PermissionStatusDistributionProps) {
  return (
    <section
      aria-label="Permission status distribution"
      className={cn(
        'min-w-0 space-y-4 rounded-[var(--radius-lg)]',
        'border border-[var(--border-subtle)]',
        'bg-[var(--surface)] p-4',
        className,
      )}
    >
      <PermissionSectionHeader
        title="Status distribution"
        description="Active and inactive permissions across the collection."
      />

      <div className="space-y-4">
        {items.map((item) => {
          const isActive = item.status === 'ACTIVE';

          return (
            <div
              key={item.status}
              className="space-y-2"
            >
              <div className="flex items-center justify-between gap-3">
                <span className="text-sm font-medium text-[var(--foreground)]">
                  {isActive ? 'Active' : 'Inactive'}
                </span>

                <span className="text-sm tabular-nums text-[var(--foreground-secondary)]">
                  {item.count.toLocaleString('en-KE')}
                  {' '}
                  <span className="text-[var(--foreground-muted)]">
                    ({item.percentage.toFixed(1)}%)
                  </span>
                </span>
              </div>

              <div
                className="h-2 overflow-hidden rounded-full bg-[var(--background-muted)]"
                role="progressbar"
                aria-label={`${isActive ? 'Active' : 'Inactive'} permissions`}
                aria-valuemin={0}
                aria-valuemax={100}
                aria-valuenow={item.percentage}
              >
                <div
                  className={cn(
                    'h-full rounded-full transition-[width]',
                    isActive
                      ? 'bg-[var(--success)]'
                      : 'bg-[var(--foreground-muted)]',
                  )}
                  style={{
                    width: `${Math.min(100, Math.max(0, item.percentage))}%`,
                  }}
                />
              </div>
            </div>
          );
        })}
      </div>

      <p className="border-t border-[var(--border-subtle)] pt-3 text-xs text-[var(--foreground-muted)]">
        Total permissions: {total.toLocaleString('en-KE')}
      </p>
    </section>
  );
}