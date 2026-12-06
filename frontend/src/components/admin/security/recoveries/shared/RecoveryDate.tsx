
// =============================================================================
// sisiMove Admin — Recovery Date
// =============================================================================
//
// Consistent date and time presentation for Recovery records.
//
// Accepts ISO date strings from the backend.
//
// =============================================================================

// =============================================================================
// Props
// =============================================================================

export interface RecoveryDateProps {
  readonly value: string | null | undefined;
  readonly format?: 'date' | 'datetime' | 'time';
  readonly fallback?: string;
  readonly className?: string;
}

// =============================================================================
// Component
// =============================================================================

export function RecoveryDate({
  value,
  format = 'datetime',
  fallback = '—',
  className,
}: RecoveryDateProps) {
  if (!value) {
    return (
      <span
        className={[
          'text-sm',
          'text-[var(--foreground-subtle)]',
          className,
        ].filter(Boolean).join(' ')}
      >
        {fallback}
      </span>
    );
  }

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return (
      <span
        className={[
          'text-sm',
          'text-[var(--foreground-muted)]',
          className,
        ].filter(Boolean).join(' ')}
        title={value}
      >
        Invalid date
      </span>
    );
  }

  const formattedValue = new Intl.DateTimeFormat(
    'en-KE',
    format === 'date'
      ? {
          day: '2-digit',
          month: 'short',
          year: 'numeric',
        }
      : format === 'time'
        ? {
            hour: '2-digit',
            minute: '2-digit',
          }
        : {
            day: '2-digit',
            month: 'short',
            year: 'numeric',
            hour: '2-digit',
            minute: '2-digit',
          },
  ).format(date);

  return (
    <time
      dateTime={date.toISOString()}
      title={date.toISOString()}
      className={[
        'text-sm',
        'text-[var(--foreground-secondary)]',
        'tabular-nums',
        className,
      ].filter(Boolean).join(' ')}
    >
      {formattedValue}
    </time>
  );
}
