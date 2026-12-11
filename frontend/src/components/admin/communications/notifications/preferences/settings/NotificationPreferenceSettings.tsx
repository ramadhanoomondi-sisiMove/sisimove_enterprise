'use client';

import {
  AdminNotificationType,
} from '@/features/admin/communications/notifications/models';

import {
  NotificationPreferenceCategoryList,
} from './NotificationPreferenceCategoryList';

import {
  NotificationPreferenceSummaryCard,
} from './NotificationPreferenceSummaryCard';

export interface NotificationPreferenceSettingsProps {
  preferences: Record<AdminNotificationType, boolean>;
  onChange: (
    type: AdminNotificationType,
    enabled: boolean,
  ) => void;
  disabled?: boolean;
  descriptions?: Partial<
    Record<AdminNotificationType, string>
  >;
  className?: string;
}

export function NotificationPreferenceSettings({
  preferences,
  onChange,
  disabled = false,
  descriptions,
  className,
}: NotificationPreferenceSettingsProps) {
  const enabledCount = Object.values(preferences)
    .filter(Boolean).length;

  const disabledCount = Object.keys(preferences).length
    - enabledCount;

  return (
    <section
      aria-labelledby="notification-preference-settings-title"
      className={className}
    >
      <div className="mb-5 flex flex-col gap-1">
        <h2
          id="notification-preference-settings-title"
          className="text-lg font-semibold text-foreground"
        >
          Notification settings
        </h2>

        <p className="text-sm text-muted-foreground">
          Choose which notification categories you want to receive.
        </p>
      </div>

      <div className="flex flex-col gap-5">
        <NotificationPreferenceSummaryCard
          enabledCount={enabledCount}
          disabledCount={disabledCount}
          totalCount={Object.keys(preferences).length}
        />

        <NotificationPreferenceCategoryList
          preferences={preferences}
          onChange={onChange}
          disabled={disabled}
          descriptions={descriptions}
        />
      </div>
    </section>
  );
}

export default NotificationPreferenceSettings;