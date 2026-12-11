
import {
  Badge,
} from '@/components/ui';

import {
  AdminNotificationChannel,
} from '@/features/admin/communications/notifications/models';

import {
  getAdminNotificationChannelLabel,
} from '@/features/admin/communications/notifications/utils';

export interface NotificationChannelBadgeProps {
  channel: AdminNotificationChannel;
  className?: string;
}

export function NotificationChannelBadge({
  channel,
  className,
}: NotificationChannelBadgeProps) {
  return (
    <Badge
      variant="outline"
      size="sm"
      className={className}
    >
      {getAdminNotificationChannelLabel(channel)}
    </Badge>
  );
}

export default NotificationChannelBadge;
