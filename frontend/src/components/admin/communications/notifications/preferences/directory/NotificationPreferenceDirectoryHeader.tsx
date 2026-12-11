
'use client';

import { Button } from '@/components/ui';

// =============================================================================
// Types
// =============================================================================

export interface NotificationPreferenceDirectoryHeaderProps {
  readonly totalItems?: number;
  readonly isRefreshing?: boolean;
  readonly onRefresh?: () => void;
}

// =============================================================================
// Component
// =============================================================================

export function NotificationPreferenceDirectoryHeader({
  totalItems,
  isRefreshing = false,
  onRefresh,
}: NotificationPreferenceDirectoryHeaderProps) {
  return (
    <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
      <div className="min-w-0 space-y-1">
        <div className="flex flex-wrap items-center gap-2">
          <h2 className="text-lg font-semibold text-[var(--foreground)]">
            Notification Preferences
          </h2>

          {typeof totalItems === 'number' && (
            <span className="rounded-full bg-[var(--surface-secondary)] px-2.5 py-0.5 text-xs font-medium text-[var(--foreground-secondary)]">
              {totalItems.toLocaleString()}
            </span>
          )}
        </div>

        <p className="text-sm text-[var(--foreground-secondary)]">
          Manage and review notification preferences configured for members.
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
      </div>
    </div>
  );
}

export default NotificationPreferenceDirectoryHeader;
