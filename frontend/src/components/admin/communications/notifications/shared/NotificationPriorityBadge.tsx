
import {
  Badge,
  type BadgeVariant,
} from '@/components/ui';

import {
  AdminNotificationPriority,
} from '@/features/admin/communications/notifications/models';

import {
  getAdminNotificationPriorityLabel,
} from '@/features/admin/communications/notifications/utils';

export interface NotificationPriorityBadgeProps {
  priority: AdminNotificationPriority;
  className?: string;
}

const priorityVariants: Record<
  AdminNotificationPriority,
  BadgeVariant
> = {
  [AdminNotificationPriority.LOW]: 'default',
  [AdminNotificationPriority.NORMAL]: 'brand',
  [AdminNotificationPriority.HIGH]: 'warning',
  [AdminNotificationPriority.CRITICAL]: 'danger',
};

export function NotificationPriorityBadge({
  priority,
  className,
}: NotificationPriorityBadgeProps) {
  return (
    <Badge
      variant={priorityVariants[priority]}
      size="sm"
      className={className}
    >
      {getAdminNotificationPriorityLabel(priority)}
    </Badge>
  );
}

export default NotificationPriorityBadge;
