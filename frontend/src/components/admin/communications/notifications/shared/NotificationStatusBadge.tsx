
import {
  Badge,
  type BadgeVariant,
} from '@/components/ui';

import {
  AdminNotificationStatus,
} from '@/features/admin/communications/notifications/models';

import {
  getAdminNotificationStatusLabel,
} from '@/features/admin/communications/notifications/utils';

export interface NotificationStatusBadgeProps {
  status: AdminNotificationStatus;
  className?: string;
}

const statusVariants: Record<
  AdminNotificationStatus,
  BadgeVariant
> = {
  [AdminNotificationStatus.PENDING]: 'warning',
  [AdminNotificationStatus.SENT]: 'brand',
  [AdminNotificationStatus.READ]: 'success',
  [AdminNotificationStatus.FAILED]: 'danger',
  [AdminNotificationStatus.CANCELLED]: 'default',
};

export function NotificationStatusBadge({
  status,
  className,
}: NotificationStatusBadgeProps) {
  return (
    <Badge
      variant={statusVariants[status]}
      size="sm"
      className={className}
    >
      {getAdminNotificationStatusLabel(status)}
    </Badge>
  );
}

export default NotificationStatusBadge;
