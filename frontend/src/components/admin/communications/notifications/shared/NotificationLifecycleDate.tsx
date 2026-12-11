
import {
  cn,
} from '@/foundation/utils/cn';

import {
  NotificationDateTime,
} from './NotificationDateTime';

export interface NotificationLifecycleDateProps {
  label: string;
  value: string | Date | null | undefined;
  className?: string;
}

export function NotificationLifecycleDate({
  label,
  value,
  className,
}: NotificationLifecycleDateProps) {
  if (value === null || value === undefined || value === '') {
    return null;
  }

  return (
    <div
      className={cn(
        'flex min-w-0 flex-col gap-1',
        className,
      )}
    >
      <span className="text-xs text-muted-foreground">
        {label}
      </span>

      <NotificationDateTime value={value} />
    </div>
  );
}

export default NotificationLifecycleDate;
