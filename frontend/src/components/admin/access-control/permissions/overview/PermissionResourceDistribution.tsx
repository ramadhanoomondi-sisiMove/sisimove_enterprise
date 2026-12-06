import { cn } from '@/foundation/utils/cn';

import {
  PermissionSectionHeader,
} from '../layout';

export interface PermissionResourceDistributionItem {
  readonly resource: string;
  readonly count: number;
  readonly percentage: number;
}

export interface PermissionResourceDistributionProps {
  readonly items: readonly PermissionResourceDistributionItem[];
  readonly total: number;
  readonly className?: string;
}

export function PermissionResourceDistribution({
  items,
  total,
  className,
}: PermissionResourceDistributionProps) {
  return (
    <section
      aria-label="Permission resource distribution"
      className={cn(
        'min-w-0 space-y-4 rounded-[var(--radius-lg)]',
        'border border-[var(--border-subtle)]',
        'bg-[var(--surface)] p-4',
        className,
      )}
    >
      <PermissionSectionHeader
        title="Resource distribution"
        description="How permissions are distributed across system resources."
      />

      {items.length === 0 ? (
        <p className="py-4 text-sm text-[var(--foreground-muted)]">
          No permission resources are available.
        </p>
      ) : (
        <div className="space-y-4">
          {items.map((item) => (
            <div
              key={item.resource}
              className="space-y-2"
            >
              <div className="flex items-center justify-between gap-3">
                <span className="min-w-0 truncate font-mono text-sm text-[var(--foreground)]">
                  {item.resource}
                </span>

                <span className="shrink-0 text-sm tabular-nums text-[var(--foreground-secondary)]">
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
                aria-label={`${item.resource} permissions`}
                aria-valuemin={0}
                aria-valuemax={100}
                aria-valuenow={item.percentage}
              >
                <div
                  className="h-full rounded-full bg-[var(--brand)] transition-[width]"
                  style={{
                    width: `${Math.min(100, Math.max(0, item.percentage))}%`,
                  }}
                />
              </div>
            </div>
          ))}
        </div>
      )}

      <p className="border-t border-[var(--border-subtle)] pt-3 text-xs text-[var(--foreground-muted)]">
        Total permissions: {total.toLocaleString('en-KE')}
      </p>
    </section>
  );
}