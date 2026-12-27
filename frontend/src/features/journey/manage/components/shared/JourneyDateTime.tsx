
/**
 * -----------------------------------------------------------------------------
 * sisiMove — Journey Date and Time
 * -----------------------------------------------------------------------------
 *
 * Responsibilities:
 * - Display Journey date-time values consistently.
 * - Accept Date instances and date strings.
 * - Handle missing and invalid date-time values safely.
 * - Support locale-aware formatting.
 *
 * Architecture:
 * - Presentation only.
 * - Uses the native Intl.DateTimeFormat API.
 * - Does not mutate or persist date-time values.
 * - Does not introduce external dependencies.
 *
 * -----------------------------------------------------------------------------
 */

import type {
  HTMLAttributes,
} from 'react';

// =============================================================================
// Types
// =============================================================================

export interface JourneyDateTimeProps
  extends Omit<HTMLAttributes<HTMLTimeElement>, 'children'> {
  /**
   * Date-time value to display.
   */
  readonly value: Date | string | null | undefined;

  /**
   * Locale used for date-time formatting.
   *
   * Defaults to the runtime's resolved locale.
   */
  readonly locale?: string;

  /**
   * Text displayed when the date-time is unavailable or invalid.
   */
  readonly fallback?: string;
}

// =============================================================================
// Helpers
// =============================================================================

function resolveDateTime(
  value: JourneyDateTimeProps['value'],
): Date | null {
  if (value == null) {
    return null;
  }

  const date = value instanceof Date
    ? new Date(value.getTime())
    : new Date(value);

  if (Number.isNaN(date.getTime())) {
    return null;
  }

  return date;
}

function composeClassName(
  ...classes: Array<string | undefined>
): string {
  return classes
    .filter(Boolean)
    .join(' ');
}

// =============================================================================
// Component
// =============================================================================

export function JourneyDateTime({
  value,
  locale,
  fallback = '—',
  className,
  ...props
}: JourneyDateTimeProps) {
  const date = resolveDateTime(value);

  if (!date) {
    return (
      <time
        {...props}
        className={composeClassName(
          'text-[var(--foreground-muted)]',
          className,
        )}
      >
        {fallback}
      </time>
    );
  }

  const formattedDateTime = new Intl.DateTimeFormat(
    locale,
    {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
      hour: 'numeric',
      minute: '2-digit',
    },
  ).format(date);

  return (
    <time
      {...props}
      dateTime={date.toISOString()}
      className={composeClassName(
        'text-[var(--foreground-secondary)]',
        className,
      )}
    >
      {formattedDateTime}
    </time>
  );
}
