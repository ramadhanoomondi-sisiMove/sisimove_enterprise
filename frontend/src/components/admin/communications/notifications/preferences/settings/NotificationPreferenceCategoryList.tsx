'use client';

import {
  AdminNotificationType,
} from '@/features/admin/communications/notifications/models';

import {
  NotificationPreferenceCategoryItem,
} from './NotificationPreferenceCategoryItem';

export interface NotificationPreferenceCategoryListProps {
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

const NOTIFICATION_CATEGORIES: AdminNotificationType[] = [
  AdminNotificationType.JOURNEY,
  AdminNotificationType.BOOKING,
  AdminNotificationType.PAYMENT,
  AdminNotificationType.WALLET,
  AdminNotificationType.TRUST,
  AdminNotificationType.VERIFICATION,
  AdminNotificationType.MESSAGE,
  AdminNotificationType.SUPPORT,
  AdminNotificationType.SYSTEM,
];

export function NotificationPreferenceCategoryList({
  preferences,
  onChange,
  disabled = false,
  descriptions = {},
  className,
}: NotificationPreferenceCategoryListProps) {
  return (
    <div
      className={className}
      aria-label="Notification category preferences"
    >
      <div className="flex flex-col gap-3">
        {NOTIFICATION_CATEGORIES.map((type) => (
          <NotificationPreferenceCategoryItem
            key={type}
            type={type}
            enabled={preferences[type]}
            onChange={(enabled) => onChange(type, enabled)}
            description={descriptions[type]}
            disabled={disabled}
          />
        ))}
      </div>
    </div>
  );
}

export default NotificationPreferenceCategoryList;