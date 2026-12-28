
import type { HTMLAttributes } from 'react';

import {
  formatDate,
  formatDateTime,
  formatTime,
} from '@/foundation/formatters/date';
import { cn } from '@/foundation/utils/cn';

export type JourneyMessageTimestampFormat =
  | 'time'
  | 'date'
  | 'datetime';

export interface JourneyMessageTimestampProps
  extends Omit<HTMLAttributes<HTMLTimeElement>, 'children'> {
  readonly value: Date;
  readonly format?: JourneyMessageTimestampFormat;
  readonly locale?: string;
}

export function JourneyMessageTimestamp({
  value,
  format = 'time',
  locale,
  className,
  ...props
}: JourneyMessageTimestampProps) {
  if (!(value instanceof Date) || Number.isNaN(value.getTime())) {
    return null;
  }

  const formattedValue =
    format === 'date'
      ? formatDate(value, locale ? { locale } as Intl.DateTimeFormatOptions : undefined)
      : format === 'datetime'
        ? formatDateTime(value, locale ? { locale } as Intl.DateTimeFormatOptions : undefined)
        : formatTime(value, locale ? { locale } as Intl.DateTimeFormatOptions : undefined);

  return (
    <time
      {...props}
      dateTime={value.toISOString()}
      className={cn(
        'text-xs',
        'text-[var(--foreground-muted)]',
        'tabular-nums',
        className,
      )}
    >
      {formattedValue}
    </time>
  );
}

export default JourneyMessageTimestamp;
