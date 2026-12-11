
import {
  cn,
} from '@/foundation/utils/cn';

import type {
  AdminNotificationDelivery,
} from '@/features/admin/communications/notifications/models';

import {
  NotificationChannelBadge,
} from './NotificationChannelBadge';

import {
  NotificationDeliveryStatusBadge,
} from './NotificationDeliveryStatusBadge';

export interface NotificationDeliverySummaryProps {
  deliveries: AdminNotificationDelivery[];
  className?: string;
}

export function NotificationDeliverySummary({
  deliveries,
  className,
}: NotificationDeliverySummaryProps) {
  if (deliveries.length === 0) {
    return (
      <p className={cn('text-sm text-muted-foreground', className)}>
        No delivery records.
      </p>
    );
  }

  return (
    <div className={cn('flex flex-col gap-3', className)}>
      {deliveries.map((delivery) => (
        <div
          key={delivery.publicId}
          className="flex flex-wrap items-center justify-between gap-2"
        >
          <NotificationChannelBadge
            channel={delivery.channel}
          />

          <NotificationDeliveryStatusBadge
            status={delivery.status}
          />
        </div>
      ))}
    </div>
  );
}

export default NotificationDeliverySummary;
