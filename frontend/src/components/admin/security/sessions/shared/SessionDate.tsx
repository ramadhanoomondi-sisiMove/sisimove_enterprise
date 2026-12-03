
// -----------------------------------------------------------------------------
// sisiMove Admin — Session Date
// -----------------------------------------------------------------------------
//
// Responsibilities:
// - Present Session timestamps.
// - Reuse shared date formatting foundations.
// - Support date-only and date-time presentation.
// - Preserve the original timestamp in the native title attribute.
//
// -----------------------------------------------------------------------------

import {
  formatDate,
  formatDateTime,
} from '@/foundation';

// =============================================================================
// Types
// =============================================================================

export type SessionDateFormat =
  | 'date'
  | 'date-time';

export interface SessionDateProps {
  readonly value?: string | null;
  readonly format?: SessionDateFormat;
  readonly emptyLabel?: string;
  readonly className?: string;
}

// =============================================================================
// Component
// =============================================================================

export function SessionDate({
  value,
  format = 'date-time',
  emptyLabel = '—',
  className,
}: SessionDateProps) {
  if (!value) {
    return (
      <span className={className}>
        {emptyLabel}
      </span>
    );
  }

  const timestamp = new Date(value);

  if (Number.isNaN(timestamp.getTime())) {
    return (
      <span
        className={className}
        title={value}
      >
        Invalid date
      </span>
    );
  }

  const formattedValue =
    format === 'date'
      ? formatDate(timestamp)
      : formatDateTime(timestamp);

  return (
    <time
      dateTime={timestamp.toISOString()}
      title={timestamp.toISOString()}
      className={[
        'text-sm',
        'text-[var(--foreground-secondary)]',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
    >
      {formattedValue}
    </time>
  );
}

export default SessionDate;
