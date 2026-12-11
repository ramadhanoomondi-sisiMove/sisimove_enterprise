
'use client';

import { Button } from '@/components/ui';

// =============================================================================
// Types
// =============================================================================

export interface NotificationDirectoryHeaderProps {
  readonly totalNotifications?: number;
  readonly isRefreshing?: boolean;
  readonly onCreate?: () => void;
  readonly onRefresh?: () => void;
}

// =============================================================================
// Component
// =============================================================================

export function NotificationDirectoryHeader({
  totalNotifications,
  isRefreshing = false,
  onCreate,
  onRefresh,
}: NotificationDirectoryHeaderProps) {
  return (
    <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
      <div className="min-w-0 space-y-1">
        <div className="flex flex-wrap items-center gap-2">
          <h2 className="text-lg font-semibold text-[var(--foreground)]">
            Notifications
          </h2>

          {typeof totalNotifications === 'number' && (
            <span className="rounded-full bg-[var(--surface-secondary)] px-2.5 py-0.5 text-xs font-medium text-[var(--foreground-secondary)]">
              {totalNotifications.toLocaleString()}
            </span>
          )}
        </div>

        <p className="text-sm text-[var(--foreground-secondary)]">
          Manage, monitor and review member notifications.
        </p>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        {onRefresh && (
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
        )}

        {onCreate && (
          <Button
            type="button"
            size="sm"
            onClick={onCreate}
          >
            Create notification
          </Button>
        )}
      </div>
    </div>
  );
}

export default NotificationDirectoryHeader;
