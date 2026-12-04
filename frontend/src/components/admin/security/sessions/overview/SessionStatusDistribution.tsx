
import { Card, Divider } from '@/components/ui';

import {
  AdminSessionStatus,
} from '@/features/admin/security/sessions/models/admin-session.enums';

import type {
  AdminSessionOverview,
} from '@/features/admin/security/sessions/models';

import { SessionStatusBadge } from '../shared/SessionStatusBadge';
import { SessionSectionHeader } from '../layout/SessionSectionHeader';

import { cn } from '@/foundation/utils/cn';

// =============================================================================
// Types
// =============================================================================

export interface SessionStatusDistributionProps {
  readonly overview: AdminSessionOverview;
  readonly className?: string;
}

// =============================================================================
// Status Configuration
// =============================================================================

const statusOrder: readonly AdminSessionStatus[] = [
  AdminSessionStatus.ACTIVE,
  AdminSessionStatus.EXPIRED,
  AdminSessionStatus.REVOKED,
];

// =============================================================================
// Component
// =============================================================================

export function SessionStatusDistribution({
  overview,
  className,
}: SessionStatusDistributionProps) {
  const distribution = statusOrder.map((status) => {
    const item = overview.statusDistribution.find(
      (entry) => entry.status === status,
    );

    return {
      status,
      count: item?.count ?? 0,
      percentage: item?.percentage ?? 0,
    };
  });

  return (
    <Card
      padding="lg"
      className={cn('h-full', className)}
    >
      <SessionSectionHeader
        title="Session status"
        description="Distribution of recorded sessions by lifecycle status."
      />

      <div className="mt-6 space-y-5">
        {distribution.map((item) => (
          <div key={item.status}>
            <div className="mb-2 flex items-center justify-between gap-3">
              <SessionStatusBadge status={item.status} />

              <div className="flex items-center gap-2 text-sm tabular-nums">
                <span className="font-semibold text-[var(--foreground)]">
                  {item.count.toLocaleString()}
                </span>

                <span className="text-[var(--foreground-muted)]">
                  {item.percentage.toFixed(1)}%
                </span>
              </div>
            </div>

            <div
              className="h-2 overflow-hidden rounded-full bg-[var(--background-muted)]"
              role="progressbar"
              aria-label={`${item.status.toLowerCase()} sessions`}
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={Math.min(
                100,
                Math.max(0, item.percentage),
              )}
            >
              <div
                className={cn(
                  'h-full rounded-full transition-[width]',
                  item.status === AdminSessionStatus.ACTIVE &&
                    'bg-[var(--success)]',
                  item.status === AdminSessionStatus.EXPIRED &&
                    'bg-[var(--warning)]',
                  item.status === AdminSessionStatus.REVOKED &&
                    'bg-[var(--danger)]',
                )}
                style={{
                  width: `${Math.min(
                    100,
                    Math.max(0, item.percentage),
                  )}%`,
                }}
              />
            </div>
          </div>
        ))}
      </div>

      <Divider className="my-5" />

      <div className="flex items-center justify-between gap-3 text-sm">
        <span className="text-[var(--foreground-muted)]">
          Total sessions
        </span>

        <span className="font-semibold tabular-nums text-[var(--foreground)]">
          {overview.totalSessions.toLocaleString()}
        </span>
      </div>
    </Card>
  );
}
