
import {
  formatDate,
  formatDateTime,
} from '@/foundation/formatters/date';

interface IdentityDateProps {
  readonly value?: string | null;
  readonly format?: 'date' | 'datetime' | 'relative';
  readonly fallback?: string;
  readonly referenceTime?: number;
}

export function IdentityDate({
  value,
  format = 'datetime',
  fallback = '—',
  referenceTime,
}: IdentityDateProps) {
  if (!value) {
    return (
      <span className="text-sm text-[var(--foreground-muted)]">
        {fallback}
      </span>
    );
  }

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return (
      <span className="text-sm text-[var(--foreground-muted)]">
        {fallback}
      </span>
    );
  }

  if (format === 'relative') {
    if (referenceTime === undefined) {
      return (
        <time
          dateTime={date.toISOString()}
          className="text-sm text-[var(--foreground-secondary)]"
        >
          {formatDateTime(date)}
        </time>
      );
    }

    const seconds = Math.round(
      (date.getTime() - referenceTime) / 1000,
    );

    const relative = new Intl.RelativeTimeFormat('en-KE', {
      numeric: 'auto',
    });

    const units: Array<{
      limit: number;
      divisor: number;
      unit: Intl.RelativeTimeFormatUnit;
    }> = [
      { limit: 60, divisor: 1, unit: 'second' },
      { limit: 3600, divisor: 60, unit: 'minute' },
      { limit: 86400, divisor: 3600, unit: 'hour' },
      { limit: 2592000, divisor: 86400, unit: 'day' },
      { limit: 31536000, divisor: 2592000, unit: 'month' },
      { limit: Infinity, divisor: 31536000, unit: 'year' },
    ];

    const selected = units.find(
      (unit) => Math.abs(seconds) < unit.limit,
    )!;

    return (
      <time
        dateTime={date.toISOString()}
        title={date.toLocaleString('en-KE')}
        className="text-sm text-[var(--foreground-secondary)]"
      >
        {relative.format(
          Math.round(seconds / selected.divisor),
          selected.unit,
        )}
      </time>
    );
  }

  const formatted =
    format === 'date'
      ? formatDate(date)
      : formatDateTime(date);

  return (
    <time
      dateTime={date.toISOString()}
      className="text-sm text-[var(--foreground-secondary)]"
    >
      {formatted}
    </time>
  );
}

export default IdentityDate;
