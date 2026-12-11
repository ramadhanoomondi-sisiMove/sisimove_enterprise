
import {
  cn,
} from '@/foundation/utils/cn';

import {
  NotificationLifecycleDate,
} from './NotificationLifecycleDate';

export interface NotificationLifecycleSummaryProps {
  sentAt?: string | Date | null;
  readAt?: string | Date | null;
  failedAt?: string | Date | null;
  cancelledAt?: string | Date | null;
  className?: string;
}

export function NotificationLifecycleSummary({
  sentAt,
  readAt,
  failedAt,
  cancelledAt,
  className,
}: NotificationLifecycleSummaryProps) {
  const hasLifecycleDates = Boolean(
    sentAt || readAt || failedAt || cancelledAt,
  );

  if (!hasLifecycleDates) {
    return null;
  }

  return (
    <div
      className={cn(
        'grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4',
        className,
      )}
    >
      <NotificationLifecycleDate
        label="Sent"
        value={sentAt}
      />

      <NotificationLifecycleDate
        label="Read"
        value={readAt}
      />

      <NotificationLifecycleDate
        label="Failed"
        value={failedAt}
      />

      <NotificationLifecycleDate
        label="Cancelled"
        value={cancelledAt}
      />
    </div>
  );
}

export default NotificationLifecycleSummary;
