
'use client';

// -----------------------------------------------------------------------------
// sisiMove — Admin Notification Preference Category Item
// -----------------------------------------------------------------------------
//
// Responsibilities:
//
// - Display an individual notification category preference.
// - Show the category label and current preference status.
// - Provide an interactive toggle for enabling or disabling the category.
// - Support optional descriptions and disabled states.
// - Keep category presentation and preference state clearly separated.
//
// -----------------------------------------------------------------------------

import {
  cn,
} from '@/foundation/utils/cn';

import type {
  AdminNotificationType,
} from '@/features/admin/communications/notifications/models';

import {
  NotificationPreferenceCategoryBadge,
} from '../categories/NotificationPreferenceCategoryBadge';

import {
  NotificationPreferenceStatus,
} from './NotificationPreferenceStatus';

import {
  NotificationPreferenceToggle,
} from './NotificationPreferenceToggle';

// =============================================================================
// Types
// =============================================================================

export interface NotificationPreferenceCategoryItemProps {
  readonly type: AdminNotificationType;
  readonly enabled: boolean;
  readonly onChange: (enabled: boolean) => void;
  readonly description?: string;
  readonly disabled?: boolean;
  readonly className?: string;
}

// =============================================================================
// Component
// =============================================================================

export function NotificationPreferenceCategoryItem({
  type,
  enabled,
  onChange,
  description,
  disabled = false,
  className,
}: NotificationPreferenceCategoryItemProps) {
  const categoryLabel = enabled ? 'Enabled' : 'Disabled';

  return (
    <div
      className={cn(
        'flex flex-col gap-3',
        'rounded-[var(--radius-md)]',
        'border border-[var(--border)]',
        'bg-[var(--surface)]',
        'p-4',
        'sm:flex-row sm:items-center sm:justify-between',
        className,
      )}
    >
      <div className="flex min-w-0 flex-col gap-2">
        <div className="flex flex-wrap items-center gap-2">
          <NotificationPreferenceCategoryBadge
            type={type}
          />

          <NotificationPreferenceStatus
            enabled={enabled}
          />
        </div>

        {description && (
          <p className="text-sm leading-5 text-muted-foreground">
            {description}
          </p>
        )}
      </div>

      <div className="flex shrink-0 items-center justify-between gap-4 sm:justify-end">
        <NotificationPreferenceToggle
          id={`notification-preference-${type.toLowerCase()}`}
          label={categoryLabel}
          enabled={enabled}
          onChange={onChange}
          disabled={disabled}
        />
      </div>
    </div>
  );
}

export default NotificationPreferenceCategoryItem;
