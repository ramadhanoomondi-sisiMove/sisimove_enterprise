
import { Card } from '@/components/ui';

import {
  AdminNotificationStatus,
} from '@/features/admin/communications/notifications/models';

import type {
  AdminNotificationStatusCounts,
} from '@/features/admin/communications/notifications/models';

import { formatNumber } from '@/foundation';
import { cn } from '@/foundation/utils/cn';

// =============================================================================
// Types
// =============================================================================

export interface NotificationSummaryProps {
  readonly total: number;
  readonly counts: AdminNotificationStatusCounts;
  readonly className?: string;
}

// =============================================================================
// Configuration
// =============================================================================

const statusItems = [
  {
    status: AdminNotificationStatus.PENDING,
    label: 'Pending',
    colorClass: 'bg-amber-500',
  },
  {
    status: AdminNotificationStatus.SENT,
    label: 'Sent',
    colorClass: 'bg-blue-500',
  },
  {
    status: AdminNotificationStatus.READ,
    label: 'Read',
    colorClass: 'bg-emerald-500',
  },
  {
    status: AdminNotificationStatus.FAILED,
    label: 'Failed',
    colorClass: 'bg-red-500',
  },
  {
    status: AdminNotificationStatus.CANCELLED,
    label: 'Cancelled',
    colorClass: 'bg-gray-400',
  },
] as const;

// =============================================================================
// Component
// =============================================================================

export function NotificationSummary({
  total,
  counts,
  className,
}: NotificationSummaryProps) {
  return (
    <Card
      padding="md"
      variant="default"
      className={cn('flex min-w-0 flex-col gap-5', className)}
    >
      <div className="flex items-center justify-between gap-3">
        <div>
          <h3 className="text-sm font-semibold text-[var(--foreground)]">
            Notification Summary
          </h3>

          <p className="mt-1 text-xs text-[var(--foreground-muted)]">
            Distribution by notification status
          </p>
        </div>

        <div className="text-right">
          <p className="text-xl font-semibold text-[var(--foreground)]">
            {formatNumber(total)}
          </p>

          <p className="text-xs text-[var(--foreground-muted)]">
            Total notifications
          </p>
        </div>
      </div>

      <div className="flex flex-col gap-4">
        {statusItems.map((item) => {
          const count = counts[item.status] ?? 0;
          const percentage =
            total > 0 ? Math.min((count / total) * 100, 100) : 0;

          return (
            <div key={item.status} className="flex flex-col gap-2">
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <span
                    className={cn(
                      'h-2.5 w-2.5 rounded-full',
                      item.colorClass,
                    )}
                    aria-hidden="true"
                  />

                  <span className="text-sm text-[var(--foreground)]">
                    {item.label}
                  </span>
                </div>

                <span className="text-sm font-medium tabular-nums text-[var(--foreground)]">
                  {formatNumber(count)}
                </span>
              </div>

              <div
                className="h-2 overflow-hidden rounded-full bg-[var(--background-muted)]"
                role="progressbar"
                aria-label={`${item.label} notifications`}
                aria-valuemin={0}
                aria-valuemax={total}
                aria-valuenow={count}
              >
                <div
                  className={cn(
                    'h-full rounded-full transition-all',
                    item.colorClass,
                  )}
                  style={{ width: `${percentage}%` }}
                />
              </div>
            </div>
          );
        })}
      </div>
    </Card>
  );
}

export default NotificationSummary;
