import type { HTMLAttributes } from 'react';

import { formatDate } from '@/foundation/formatters/date';
import { cn } from '@/foundation/utils/cn';

export interface MessagingDateProps
  extends Omit<HTMLAttributes<HTMLTimeElement>, 'children'> {
  value?: string | Date | null;
  fallback?: string;
  options?: Intl.DateTimeFormatOptions;
}

export function MessagingDate({
  value,
  fallback = '—',
  options,
  className,
  ...props
}: MessagingDateProps) {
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
      {formatDate(date, options)}
    </time>
  );
}