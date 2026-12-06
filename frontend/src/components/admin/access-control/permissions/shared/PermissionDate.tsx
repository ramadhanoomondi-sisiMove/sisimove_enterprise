
import {
  formatDate,
  formatDateTime,
} from '@/foundation/formatters/date';

export interface PermissionDateProps {
  value?: string | Date | null;
  showTime?: boolean;
  fallback?: string;
}

export function PermissionDate({
  value,
  showTime = false,
  fallback = '—',
}: PermissionDateProps) {
  if (value === undefined || value === null || value === '') {
    return (
      <span className="text-sm text-[var(--foreground-muted)]">
        {fallback}
      </span>
    );
  }

  const date =
    value instanceof Date
      ? value
      : new Date(value);

  if (Number.isNaN(date.getTime())) {
    return (
      <span className="text-sm text-[var(--foreground-muted)]">
        {fallback}
      </span>
    );
  }

  const formatted = showTime
    ? formatDateTime(date)
    : formatDate(date);

  return (
    <time
      dateTime={date.toISOString()}
      title={date.toISOString()}
      className="text-sm text-[var(--foreground-secondary)]"
    >
      {formatted}
    </time>
  );
}
