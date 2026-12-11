
import {
  Badge,
  type BadgeVariant,
} from '@/components/ui';

import {
  AdminNotificationDeliveryStatus,
} from '@/features/admin/communications/notifications/models';

import {
  getAdminNotificationDeliveryStatusLabel,
} from '@/features/admin/communications/notifications/utils';

export interface NotificationDeliveryStatusBadgeProps {
  status: AdminNotificationDeliveryStatus;
  className?: string;
}

const deliveryStatusVariants: Record<
  AdminNotificationDeliveryStatus,
  BadgeVariant
> = {
  [AdminNotificationDeliveryStatus.PENDING]: 'warning',
  [AdminNotificationDeliveryStatus.SENT]: 'brand',
  [AdminNotificationDeliveryStatus.DELIVERED]: 'success',
  [AdminNotificationDeliveryStatus.FAILED]: 'danger',
  [AdminNotificationDeliveryStatus.CANCELLED]: 'default',
};

export function NotificationDeliveryStatusBadge({
  status,
  className,
}: NotificationDeliveryStatusBadgeProps) {
  return (
    <Badge
      variant={deliveryStatusVariants[status]}
      size="sm"
      className={className}
    >
      {getAdminNotificationDeliveryStatusLabel(status)}
    </Badge>
  );
}

export default NotificationDeliveryStatusBadge;
