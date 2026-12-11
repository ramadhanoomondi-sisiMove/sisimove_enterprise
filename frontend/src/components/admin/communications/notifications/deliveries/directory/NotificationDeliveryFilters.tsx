
'use client';

import { Button } from '@/components/ui';

import {
  AdminNotificationChannel,
  AdminNotificationDeliveryStatus,
} from '@/features/admin/communications/notifications/models';

// =============================================================================
// Types
// =============================================================================

export interface NotificationDeliveryFiltersValue {
  readonly channel: AdminNotificationChannel | 'ALL';
  readonly status: AdminNotificationDeliveryStatus | 'ALL';
}

export interface NotificationDeliveryFiltersProps {
  readonly value: NotificationDeliveryFiltersValue;
  readonly onChange: (value: NotificationDeliveryFiltersValue) => void;
  readonly disabled?: boolean;
}

// =============================================================================
// Constants
// =============================================================================

const DELIVERY_CHANNELS = Object.values(AdminNotificationChannel);
const DELIVERY_STATUSES = Object.values(AdminNotificationDeliveryStatus);

// =============================================================================
// Component
// =============================================================================

export function NotificationDeliveryFilters({
  value,
  onChange,
  disabled = false,
}: NotificationDeliveryFiltersProps) {
  const hasActiveFilters =
    value.channel !== 'ALL' ||
    value.status !== 'ALL';

  const updateFilter = <K extends keyof NotificationDeliveryFiltersValue>(
    key: K,
    nextValue: NotificationDeliveryFiltersValue[K],
  ) => {
    onChange({
      ...value,
      [key]: nextValue,
    });
  };

  const clearFilters = () => {
    onChange({
      channel: 'ALL',
      status: 'ALL',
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

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        {/* Delivery channel */}
        <div className="space-y-1.5">
          <label
            htmlFor="notification-delivery-filter-channel"
            className="text-xs font-medium text-[var(--foreground-secondary)]"
          >
            Channel
          </label>

          <select
            id="notification-delivery-filter-channel"
            value={value.channel}
            onChange={(event) =>
              updateFilter(
                'channel',
                event.target.value as NotificationDeliveryFiltersValue['channel'],
              )
            }
            disabled={disabled}
            className="w-full rounded-lg border border-[var(--border)] bg-[var(--surface)] px-3 py-2 text-sm text-[var(--foreground)] outline-none focus:border-[var(--primary)] disabled:cursor-not-allowed disabled:opacity-50"
          >
            <option value="ALL">All channels</option>

            {DELIVERY_CHANNELS.map((channel) => (
              <option key={channel} value={channel}>
                {channel}
              </option>
            ))}
          </select>
        </div>

        {/* Delivery status */}
        <div className="space-y-1.5">
          <label
            htmlFor="notification-delivery-filter-status"
            className="text-xs font-medium text-[var(--foreground-secondary)]"
          >
            Status
          </label>

          <select
            id="notification-delivery-filter-status"
            value={value.status}
            onChange={(event) =>
              updateFilter(
                'status',
                event.target.value as NotificationDeliveryFiltersValue['status'],
              )
            }
            disabled={disabled}
            className="w-full rounded-lg border border-[var(--border)] bg-[var(--surface)] px-3 py-2 text-sm text-[var(--foreground)] outline-none focus:border-[var(--primary)] disabled:cursor-not-allowed disabled:opacity-50"
          >
            <option value="ALL">All statuses</option>

            {DELIVERY_STATUSES.map((status) => (
              <option key={status} value={status}>
                {status}
              </option>
            ))}
          </select>
        </div>
      </div>
    </div>
  );
}

export default NotificationDeliveryFilters;
