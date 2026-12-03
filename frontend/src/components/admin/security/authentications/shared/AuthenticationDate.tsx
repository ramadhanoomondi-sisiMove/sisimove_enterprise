
// -----------------------------------------------------------------------------
// sisiMove Admin — Authentication Date
// -----------------------------------------------------------------------------
//
// Responsibilities:
// - Format Authentication lifecycle timestamps.
// - Reuse shared sisiMove date formatters.
// - Handle missing and invalid dates safely.
// - Provide semantic time markup.
//
// -----------------------------------------------------------------------------

import {
  formatDate,
  formatDateTime,
  formatTime,
} from '@/foundation';

// =============================================================================
// Types
// =============================================================================

export type AuthenticationDateFormat =
  | 'date'
  | 'time'
  | 'dateTime';

export interface AuthenticationDateProps {
  readonly value?: string | Date | null;
  readonly format?: AuthenticationDateFormat;
  readonly emptyLabel?: string;
  readonly className?: string;
}

// =============================================================================
// Component
// =============================================================================

export function AuthenticationDate({
  value,
  format = 'dateTime',
  emptyLabel = '—',
  className,
}: AuthenticationDateProps) {
  if (value === null || value === undefined || value === '') {
    return (
      <span className={className}>
        {emptyLabel}
      </span>
    );
  }

  const date = value instanceof Date
    ? value
    : new Date(value);

  if (Number.isNaN(date.getTime())) {
    return (
      <span className={className}>
        {emptyLabel}
      </span>
    );
  }

  const formattedValue =
    format === 'date'
      ? formatDate(date)
      : format === 'time'
        ? formatTime(date)
        : formatDateTime(date);

  return (
    <time
      dateTime={date.toISOString()}
      className={className}
    >
      {formattedValue}
    </time>
  );
}
