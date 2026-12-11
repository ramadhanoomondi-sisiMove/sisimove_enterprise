
import {
  cn,
} from '@/foundation/utils/cn';

export interface NotificationDateTimeProps {
  value: string | Date | null | undefined;
  className?: string;
}

const dateTimeFormatter = new Intl.DateTimeFormat('en-KE', {
  dateStyle: 'medium',
  timeStyle: 'short',
});

export function NotificationDateTime({
  value,
  className,
}: NotificationDateTimeProps) {
  if (value === null || value === undefined || value === '') {
    return (
      <span
        className={cn(
          'text-sm text-muted-foreground',
          className,
        )}
      >
        —
      </span>
    );
  }

  const date = value instanceof Date
    ? value
    : new Date(value);

  if (Number.isNaN(date.getTime())) {
    return (
      <span
        className={cn(
          'text-sm text-muted-foreground',
          className,
        )}
      >
        —
      </span>
    );
  }

  return (
    <time
      dateTime={date.toISOString()}
      className={cn(
        'text-sm text-muted-foreground',
        className,
      )}
    >
      {dateTimeFormatter.format(date)}
    </time>
  );
}

export default NotificationDateTime;
