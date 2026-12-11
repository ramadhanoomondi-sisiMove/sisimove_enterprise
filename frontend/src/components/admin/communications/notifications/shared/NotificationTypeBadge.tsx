
import {
  Badge,
} from '@/components/ui';

import {
  AdminNotificationType,
} from '@/features/admin/communications/notifications/models';

import {
  getAdminNotificationTypeLabel,
} from '@/features/admin/communications/notifications/utils';

export interface NotificationTypeBadgeProps {
  type: AdminNotificationType;
  className?: string;
}

export function NotificationTypeBadge({
  type,
  className,
}: NotificationTypeBadgeProps) {
  return (
    <Badge
      variant="outline"
      size="sm"
      className={className}
    >
      {getAdminNotificationTypeLabel(type)}
    </Badge>
  );
}

export default NotificationTypeBadge;
