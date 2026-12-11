
import {
  cn,
} from '@/foundation/utils/cn';

import {
  AdminNotificationType,
  AdminNotificationPriority,
  AdminNotificationStatus,
} from '@/features/admin/communications/notifications/models';

import {
  NotificationTypeBadge,
} from './NotificationTypeBadge';

import {
  NotificationPriorityBadge,
} from './NotificationPriorityBadge';

import {
  NotificationStatusBadge,
} from './NotificationStatusBadge';

import {
  NotificationDate,
} from './NotificationDate';

export interface NotificationMetadataProps {
  type: AdminNotificationType;
  priority: AdminNotificationPriority;
  status: AdminNotificationStatus;
  createdAt: string | Date;
  className?: string;
}

export function NotificationMetadata({
  type,
  priority,
  status,
  createdAt,
  className,
}: NotificationMetadataProps) {
  return (
    <div
      className={cn(
        'flex flex-wrap items-center gap-2',
        className,
      )}
    >
      <NotificationTypeBadge type={type} />

      <NotificationPriorityBadge priority={priority} />

      <NotificationStatusBadge status={status} />

      <NotificationDate
        value={createdAt}
        className="ml-auto"
      />
    </div>
  );
}

export default NotificationMetadata;
