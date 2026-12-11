
'use client';

import { Button } from '@/components/ui';

// =============================================================================
// Types
// =============================================================================

export interface NotificationDeliveryDirectoryHeaderProps {
  readonly totalDeliveries?: number;
  readonly isRefreshing?: boolean;
  readonly onRefresh?: () => void;
}

// =============================================================================
// Component
// =============================================================================

export function NotificationDeliveryDirectoryHeader({
  totalDeliveries,
  isRefreshing = false,
  onRefresh,
}: NotificationDeliveryDirectoryHeaderProps) {
  return (
    <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
      <div className="min-w-0 space-y-1">
        <div className="flex flex-wrap items-center gap-2">
          <h2 className="text-lg font-semibold text-[var(--foreground)]">
            Notification Deliveries
          </h2>

          {typeof totalDeliveries === 'number' && (
            <span className="rounded-full bg-[var(--surface-secondary)] px-2.5 py-0.5 text-xs font-medium text-[var(--foreground-secondary)]">
              {totalDeliveries.toLocaleString()}
            </span>
          )}
        </div>

        <p className="text-sm text-[var(--foreground-secondary)]">
          Monitor delivery channels, statuses and delivery activity.
        </p>
      </div>

      {onRefresh && (
        <div className="flex flex-wrap items-center gap-2">
          <Button
            type="button"
            variant="outline"
            size="sm"
            loading={isRefreshing}
            disabled={isRefreshing}
            onClick={onRefresh}
          >
            Refresh
          </Button>
        </div>
      )}
    </div>
  );
}

export default NotificationDeliveryDirectoryHeader;
