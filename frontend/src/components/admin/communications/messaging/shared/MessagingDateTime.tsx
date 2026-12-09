import type { HTMLAttributes } from 'react';

import { formatDateTime } from '@/foundation/formatters/date';
import { cn } from '@/foundation/utils/cn';

export interface MessagingDateTimeProps
  extends Omit<HTMLAttributes<HTMLTimeElement>, 'children'> {
  value?: string | Date | null;
  fallback?: string;
  options?: Intl.DateTimeFormatOptions;
}

export function MessagingDateTime({
  value,
  fallback = '—',
  options,
  className,
  ...props
}: MessagingDateTimeProps) {
  const date = value instanceof Date
    ? value
    : value
      ? new Date(value)
      : null;

  const isValidDate =
    date !== null && !Number.isNaN(date.getTime());

  if (!isValidDate || !date) {
    return (
      <time className={cn('text-sm text-[var(--foreground-muted)]', className)} {...props}>
        {fallback}
      </time>
    );
  }

  return (
    <time
      dateTime={date.toISOString()}
      className={cn('text-sm text-[var(--foreground-secondary)]', className)}
      {...props}
    >
      {formatDateTime(date, options)}
    </time>
  );
}