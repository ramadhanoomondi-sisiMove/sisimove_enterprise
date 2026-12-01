
import {
  formatDate,
  formatDateTime,
} from '@/foundation';

export interface AccountingDateProps {
  readonly value?: string | Date | null;
  readonly includeTime?: boolean;
  readonly fallback?: string;
  readonly className?: string;
}

export function AccountingDate({
  value,
  includeTime = false,
  fallback = '—',
  className,
}: AccountingDateProps) {
  if (value === null || value === undefined || value === '') {
    return (
      <span className={className}>
        {fallback}
      </span>
    );
  }

  const date = value instanceof Date ? value : new Date(value);

  if (Number.isNaN(date.getTime())) {
    return (
      <span className={className}>
        {fallback}
      </span>
    );
  }

  const formattedValue = includeTime
    ? formatDateTime(date)
    : formatDate(date);

  return (
    <time
      dateTime={date.toISOString()}
      className={[
        'whitespace-nowrap text-sm text-[var(--foreground-secondary)]',
        className,
      ].filter(Boolean).join(' ')}
    >
      {formattedValue}
    </time>
  );
}
