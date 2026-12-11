import {
  Badge,
  Card,
} from '@/components/ui';

import {
  cn,
} from '@/foundation/utils/cn';

export interface NotificationPreferenceSummaryCardProps {
  enabledCount: number;
  disabledCount: number;
  totalCount?: number;
  className?: string;
}

export function NotificationPreferenceSummaryCard({
  enabledCount,
  disabledCount,
  totalCount = 9,
  className,
}: NotificationPreferenceSummaryCardProps) {
  const allEnabled = enabledCount === totalCount;
  const allDisabled = enabledCount === 0;

  const statusLabel = allEnabled
    ? 'All enabled'
    : allDisabled
      ? 'All disabled'
      : 'Partially enabled';

  const statusVariant = allEnabled
    ? 'success'
    : allDisabled
      ? 'warning'
      : 'outline';

  return (
    <Card
      variant="outlined"
      padding="md"
      className={cn(
        'flex flex-col gap-4',
        className,
      )}
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-col gap-1">
          <h3 className="text-sm font-semibold text-foreground">
            Notification preferences
          </h3>

          <p className="text-sm text-muted-foreground">
            Overview of enabled and disabled notification categories.
          </p>
        </div>

        <Badge
          variant={statusVariant}
          size="sm"
        >
          {statusLabel}
        </Badge>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div className="rounded-[var(--radius-md)] bg-[var(--background-muted)] p-3">
          <p className="text-xs text-muted-foreground">
            Enabled
          </p>

          <p className="mt-1 text-2xl font-semibold tabular-nums text-foreground">
            {enabledCount}
          </p>
        </div>

        <div className="rounded-[var(--radius-md)] bg-[var(--background-muted)] p-3">
          <p className="text-xs text-muted-foreground">
            Disabled
          </p>

          <p className="mt-1 text-2xl font-semibold tabular-nums text-foreground">
            {disabledCount}
          </p>
        </div>
      </div>

      <div className="flex flex-col gap-2">
        <div className="flex items-center justify-between text-xs">
          <span className="text-muted-foreground">
            Enabled categories
          </span>

          <span className="font-medium tabular-nums text-foreground">
            {enabledCount} / {totalCount}
          </span>
        </div>

        <div
          className="h-2 overflow-hidden rounded-full bg-[var(--background-muted)]"
          role="progressbar"
          aria-label="Enabled notification categories"
          aria-valuemin={0}
          aria-valuemax={totalCount}
          aria-valuenow={enabledCount}
        >
          <div
            className="h-full rounded-full bg-[var(--success)] transition-[width] duration-200"
            style={{
              width: `${
                totalCount > 0
                  ? Math.min(
                      100,
                      Math.max(0, (enabledCount / totalCount) * 100),
                    )
                  : 0
              }%`,
            }}
          />
        </div>
      </div>
    </Card>
  );
}

export default NotificationPreferenceSummaryCard;