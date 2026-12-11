
import {
  cn,
} from '@/foundation/utils/cn';

import {
  formatAdminNotificationDate,
} from '@/features/admin/communications/notifications/utils';

export interface NotificationDateProps {
  value: string | Date | null | undefined;
  className?: string;
}

export function NotificationDate({
  value,
  className,
}: NotificationDateProps) {
  return (
    <time
      className={cn(
        'text-sm text-muted-foreground',
        className,
      )}
    >
      {formatAdminNotificationDate(value)}
    </time>
  );
}

export default NotificationDate;
