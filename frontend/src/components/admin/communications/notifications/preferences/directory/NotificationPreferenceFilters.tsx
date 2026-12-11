
'use client';

// -----------------------------------------------------------------------------
// sisiMove — Admin Notification Preference Filters
// -----------------------------------------------------------------------------
//
// Responsibilities:
// - Filter notification preferences by configuration status.
// - Support all, fully enabled, fully disabled, and partially enabled views.
// - Delegate filter state management to the parent component.
// - Allow active filters to be cleared.
//
// -----------------------------------------------------------------------------

import type {
  AdminNotificationPreference,
} from '@/features/admin/communications/notifications';

// =============================================================================
// Types
// =============================================================================

export type NotificationPreferenceStatusFilter =
  | 'ALL'
  | 'ALL_ENABLED'
  | 'ALL_DISABLED'
  | 'PARTIALLY_ENABLED';

export interface NotificationPreferenceFiltersProps {
  readonly value: NotificationPreferenceStatusFilter;
  readonly onChange: (
    value: NotificationPreferenceStatusFilter,
  ) => void;
  readonly disabled?: boolean;
}

// =============================================================================
// Constants
// =============================================================================

const PREFERENCE_STATUS_OPTIONS: {
  readonly value: NotificationPreferenceStatusFilter;
  readonly label: string;
}[] = [
  {
    value: 'ALL',
    label: 'All preferences',
  },
  {
    value: 'ALL_ENABLED',
    label: 'All enabled',
  },
  {
    value: 'ALL_DISABLED',
    label: 'All disabled',
  },
  {
    value: 'PARTIALLY_ENABLED',
    label: 'Partially enabled',
  },
];

// =============================================================================
// Filter Utility
// =============================================================================

export function matchesNotificationPreferenceStatus(
  preference: AdminNotificationPreference,
  status: NotificationPreferenceStatusFilter,
): boolean {
  switch (status) {
    case 'ALL_ENABLED':
      return preference.areAllEnabled;

    case 'ALL_DISABLED':
      return preference.areAllDisabled;

    case 'PARTIALLY_ENABLED':
      return (
        preference.hasEnabledPreferences &&
        !preference.areAllEnabled
      );

    case 'ALL':
    default:
      return true;
  }
}

// =============================================================================
// Component
// =============================================================================

export function NotificationPreferenceFilters({
  value,
  onChange,
  disabled = false,
}: NotificationPreferenceFiltersProps) {
  const hasActiveFilters = value !== 'ALL';

  // ---------------------------------------------------------------------------
  // Handlers
  // ---------------------------------------------------------------------------

  const handleClearFilters = () => {
    onChange('ALL');
  };

  // ---------------------------------------------------------------------------
  // Render
  // ---------------------------------------------------------------------------

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h3 className="text-sm font-semibold text-[var(--foreground)]">
          Filters
        </h3>

        {hasActiveFilters && (
          <button
            type="button"
            disabled={disabled}
            onClick={handleClearFilters}
            className="
              rounded-md px-2 py-1
              text-sm font-medium
              text-[var(--brand)]
              transition-colors
              hover:bg-[var(--background-subtle)]
              disabled:cursor-not-allowed
              disabled:opacity-50
            "
          >
            Clear filters
          </button>
        )}
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <div className="space-y-1.5">
          <label
            htmlFor="notification-preference-filter-status"
            className="text-xs font-medium text-[var(--foreground-secondary)]"
          >
            Preference status
          </label>

          <select
            id="notification-preference-filter-status"
            value={value}
            onChange={(event) =>
              onChange(
                event.target.value as NotificationPreferenceStatusFilter,
              )
            }
            disabled={disabled}
            className="
              w-full rounded-lg
              border border-[var(--border)]
              bg-[var(--surface)]
              px-3 py-2
              text-sm text-[var(--foreground)]
              outline-none
              transition-colors
              focus:border-[var(--primary)]
              disabled:cursor-not-allowed
              disabled:opacity-50
            "
          >
            {PREFERENCE_STATUS_OPTIONS.map((option) => (
              <option
                key={option.value}
                value={option.value}
              >
                {option.label}
              </option>
            ))}
          </select>
        </div>
      </div>
    </div>
  );
}

export default NotificationPreferenceFilters;
