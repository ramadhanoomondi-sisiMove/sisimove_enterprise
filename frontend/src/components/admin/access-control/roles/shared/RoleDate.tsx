import {
  formatDate,
  formatDateTime,
} from '@/foundation/formatters/date';

export type RoleDateFormat = 'date' | 'datetime';

export interface RoleDateProps {
  readonly value?: string | null;
  readonly format?: RoleDateFormat;
  readonly className?: string;
}

export function RoleDate({
  value,
  format = 'date',
  className,
}: RoleDateProps) {
  if (!value) {
    return (
      <span className="text-sm text-[var(--foreground-muted)]">
        —
      </span>
    );
  }

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return (
      <span className="text-sm text-[var(--foreground-muted)]">
        —
      </span>
    );
  }

  const formattedValue =
    format === 'datetime'
      ? formatDateTime(date)
      : formatDate(date);

  return (
    <time
      dateTime={date.toISOString()}
      className={[
        'text-sm',
        'text-[var(--foreground-secondary)]',
        'tabular-nums',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
    >
      {formattedValue}
    </time>
  );
}