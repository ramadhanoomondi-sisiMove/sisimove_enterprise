
import { Card, Badge } from '@/components/ui';

import type { AdminRecoveryStatus } from '@/features/admin/security/recoveries/models';

import { cn } from '@/foundation/utils/cn';

import { RecoveryStatusBadge } from '../shared';

// =============================================================================
// Types
// =============================================================================

export interface RecoveryStatusDistributionItem {
  readonly status: AdminRecoveryStatus;
  readonly count: number;
  readonly percentage: number;
}

export interface RecoveryStatusDistributionProps {
  readonly items: readonly RecoveryStatusDistributionItem[];
  readonly total: number;
  readonly className?: string;
}

// =============================================================================
// Helpers
// =============================================================================

function formatCount(value: number): string {
  return new Intl.NumberFormat('en-KE').format(value);
}

function normalizePercentage(value: number): number {
  if (!Number.isFinite(value)) {
    return 0;
  }

  return Math.min(100, Math.max(0, value));
}

// =============================================================================
// Component
// =============================================================================

export function RecoveryStatusDistribution({
  items,
  total,
  className,
}: RecoveryStatusDistributionProps) {
  return (
    <Card
      variant="default"
      padding="lg"
      className={cn('min-w-0', className)}
    >
      <div className="flex items-start justify-between gap-3">
        <div>
          <h3 className="text-base font-semibold text-[var(--foreground)]">
            Status distribution
          </h3>

          <p className="mt-1 text-sm text-[var(--foreground-muted)]">
            Recovery records grouped by lifecycle status.
          </p>
        </div>

        <Badge variant="default" size="sm">
          {formatCount(total)} total
        </Badge>
      </div>

      {items.length === 0 ? (
        <p className="mt-6 text-sm text-[var(--foreground-muted)]">
          No status distribution is available.
        </p>
      ) : (
        <div className="mt-6 space-y-5">
          {items.map((item) => {
            const percentage = normalizePercentage(item.percentage);

            return (
              <div key={item.status} className="space-y-2">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <RecoveryStatusBadge status={item.status} />

                  <div className="flex items-center gap-3 text-sm">
                    <span className="font-medium tabular-nums text-[var(--foreground)]">
                      {formatCount(item.count)}
                    </span>

                    <span className="w-12 text-right tabular-nums text-[var(--foreground-muted)]">
                      {percentage.toFixed(1)}%
                    </span>
                  </div>
                </div>

                <div
                  className="h-2 overflow-hidden rounded-full bg-[var(--background-muted)]"
                  role="progressbar"
                  aria-label={`${item.status} distribution`}
                  aria-valuemin={0}
                  aria-valuemax={100}
                  aria-valuenow={percentage}
                >
                  <div
                    className={cn(
                      'h-full rounded-full transition-[width]',
                      'bg-[var(--brand)]',
                    )}
                    style={{ width: `${percentage}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      )}
    </Card>
  );
}
