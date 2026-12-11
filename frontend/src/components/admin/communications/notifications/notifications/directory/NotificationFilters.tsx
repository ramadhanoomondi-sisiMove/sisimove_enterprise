
'use client';

import { Button } from '@/components/ui';

import {
  AdminNotificationPriority,
  AdminNotificationStatus,
  AdminNotificationType,
} from '@/features/admin/communications/notifications';

// =============================================================================
// Types
// =============================================================================

export interface NotificationFiltersValue {
  readonly type: AdminNotificationType | 'ALL';
  readonly status: AdminNotificationStatus | 'ALL';
  readonly priority: AdminNotificationPriority | 'ALL';
}

export interface NotificationFiltersProps {
  readonly value: NotificationFiltersValue;
  readonly onChange: (value: NotificationFiltersValue) => void;
  readonly disabled?: boolean;
}

// =============================================================================
// Constants
// =============================================================================

const NOTIFICATION_TYPES = Object.values(AdminNotificationType);
const NOTIFICATION_STATUSES = Object.values(AdminNotificationStatus);
const NOTIFICATION_PRIORITIES = Object.values(AdminNotificationPriority);

// =============================================================================
// Component
// =============================================================================

export function NotificationFilters({
  value,
  onChange,
  disabled = false,
}: NotificationFiltersProps) {
  const hasActiveFilters =
    value.type !== 'ALL' ||
    value.status !== 'ALL' ||
    value.priority !== 'ALL';

  const updateFilter = <K extends keyof NotificationFiltersValue>(
    key: K,
    nextValue: NotificationFiltersValue[K],
  ) => {
    onChange({
      ...value,
      [key]: nextValue,
    });
  };

  const clearFilters = () => {
    onChange({
      type: 'ALL',
      status: 'ALL',
      priority: 'ALL',
    });
  };

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h3 className="text-sm font-semibold text-[var(--foreground)]">
          Filters
        </h3>

        {hasActiveFilters && (
          <Button
            type="button"
            variant="ghost"
            size="sm"
            disabled={disabled}
            onClick={clearFilters}
          >
            Clear filters
          </Button>
        )}
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
        {/* Notification type */}
        <div className="space-y-1.5">
          <label
            htmlFor="notification-filter-type"
            className="text-xs font-medium text-[var(--foreground-secondary)]"
          >
            Notification type
          </label>

          <select
            id="notification-filter-type"
            value={value.type}
            onChange={(event) =>
              updateFilter(
                'type',
                event.target.value as NotificationFiltersValue['type'],
              )
            }
            disabled={disabled}
            className="w-full rounded-lg border border-[var(--border)] bg-[var(--surface)] px-3 py-2 text-sm text-[var(--foreground)] outline-none focus:border-[var(--primary)] disabled:cursor-not-allowed disabled:opacity-50"
          >
            <option value="ALL">All types</option>

            {NOTIFICATION_TYPES.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
        </div>

        {/* Notification status */}
        <div className="space-y-1.5">
          <label
            htmlFor="notification-filter-status"
            className="text-xs font-medium text-[var(--foreground-secondary)]"
          >
            Status
          </label>

          <select
            id="notification-filter-status"
            value={value.status}
            onChange={(event) =>
              updateFilter(
                'status',
                event.target.value as NotificationFiltersValue['status'],
              )
            }
            disabled={disabled}
            className="w-full rounded-lg border border-[var(--border)] bg-[var(--surface)] px-3 py-2 text-sm text-[var(--foreground)] outline-none focus:border-[var(--primary)] disabled:cursor-not-allowed disabled:opacity-50"
          >
            <option value="ALL">All statuses</option>

            {NOTIFICATION_STATUSES.map((status) => (
              <option key={status} value={status}>
                {status}
              </option>
            ))}
          </select>
        </div>

        {/* Notification priority */}
        <div className="space-y-1.5">
          <label
            htmlFor="notification-filter-priority"
            className="text-xs font-medium text-[var(--foreground-secondary)]"
          >
            Priority
          </label>

          <select
            id="notification-filter-priority"
            value={value.priority}
            onChange={(event) =>
              updateFilter(
                'priority',
                event.target.value as NotificationFiltersValue['priority'],
              )
            }
            disabled={disabled}
            className="w-full rounded-lg border border-[var(--border)] bg-[var(--surface)] px-3 py-2 text-sm text-[var(--foreground)] outline-none focus:border-[var(--primary)] disabled:cursor-not-allowed disabled:opacity-50"
          >
            <option value="ALL">All priorities</option>

            {NOTIFICATION_PRIORITIES.map((priority) => (
              <option key={priority} value={priority}>
                {priority}
              </option>
            ))}
          </select>
        </div>
      </div>
    </div>
  );
}

export default NotificationFilters;
