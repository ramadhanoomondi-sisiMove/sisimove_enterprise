
import {
  cn,
} from '@/foundation/utils/cn';

import {
  NotificationMemberReference,
} from './NotificationMemberReference';

import {
  NotificationDeliveryCount,
} from './NotificationDeliveryCount';

export interface NotificationRecipientSummaryProps {
  recipientPublicId: string;
  deliveryCount: number;
  hasDeliveries: boolean;
  className?: string;
}

export function NotificationRecipientSummary({
  recipientPublicId,
  deliveryCount,
  hasDeliveries,
  className,
}: NotificationRecipientSummaryProps) {
  return (
    <div
      className={cn(
        'flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between',
        className,
      )}
    >
      <NotificationMemberReference
        memberPublicId={recipientPublicId}
      />

      <NotificationDeliveryCount
        deliveryCount={deliveryCount}
        hasDeliveries={hasDeliveries}
      />
    </div>
  );
}

export default NotificationRecipientSummary;
