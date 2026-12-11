
import { Card } from '@/components/ui';

import {
  AdminNotificationChannel,
} from '@/features/admin/communications/notifications/models';

import { formatNumber } from '@/foundation';
import { cn } from '@/foundation/utils/cn';

// =============================================================================
// Types
// =============================================================================

export type NotificationChannelCounts = Record<
  AdminNotificationChannel,
  number
>;

export interface NotificationChannelSummaryProps {
  readonly total: number;
  readonly counts: NotificationChannelCounts;
  readonly className?: string;
}

// =============================================================================
// Configuration
// =============================================================================

const channelItems = [
  {
    channel: AdminNotificationChannel.IN_APP,
    label: 'In-App',
    colorClass: 'bg-violet-500',
  },
  {
    channel: AdminNotificationChannel.PUSH,
    label: 'Push',
    colorClass: 'bg-blue-500',
  },
  {
    channel: AdminNotificationChannel.EMAIL,
    label: 'Email',
    colorClass: 'bg-emerald-500',
  },
  {
    channel: AdminNotificationChannel.SMS,
    label: 'SMS',
    colorClass: 'bg-amber-500',
  },
] as const;

// =============================================================================
// Component
// =============================================================================

export function NotificationChannelSummary({
  total,
  counts,
  className,
}: NotificationChannelSummaryProps) {
  return (
    <Card
      padding="md"
      variant="default"
      className={cn('flex min-w-0 flex-col gap-5', className)}
    >
      <div className="flex items-center justify-between gap-3">
        <div>
          <h3 className="text-sm font-semibold text-[var(--foreground)]">
            Channel Summary
          </h3>

          <p className="mt-1 text-xs text-[var(--foreground-muted)]">
            Distribution across delivery channels
          </p>
        </div>

        <div className="text-right">
          <p className="text-xl font-semibold text-[var(--foreground)]">
            {formatNumber(total)}
          </p>

          <p className="text-xs text-[var(--foreground-muted)]">
            Total deliveries
          </p>
        </div>
      </div>

      <div className="flex flex-col gap-4">
        {channelItems.map((item) => {
          const count = counts[item.channel] ?? 0;

          const percentage =
            total > 0 ? Math.min((count / total) * 100, 100) : 0;

          return (
            <div key={item.channel} className="flex flex-col gap-2">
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
                aria-label={`${item.label} deliveries`}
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

export default NotificationChannelSummary;
