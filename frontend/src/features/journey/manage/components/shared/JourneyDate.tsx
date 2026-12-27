
/**
 * -----------------------------------------------------------------------------
 * sisiMove — Journey Date
 * -----------------------------------------------------------------------------
 *
 * Responsibilities:
 * - Display Journey dates consistently.
 * - Accept Date instances and date strings.
 * - Handle missing and invalid date values safely.
 * - Provide locale-aware date formatting.
 * - Preserve semantic HTML through the time element.
 *
 * Architecture:
 * - Presentation only.
 * - Uses the native Intl.DateTimeFormat API.
 * - Does not mutate or persist date values.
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

export interface JourneyDateProps
  extends Omit<HTMLAttributes<HTMLTimeElement>, 'children'> {
  /**
   * Date value to display.
   */
  readonly value: Date | string | null | undefined;

  /**
   * Locale used for date formatting.
   *
   * Defaults to the browser's resolved locale.
   */
  readonly locale?: string;

  /**
   * Text displayed when the date is unavailable or invalid.
   */
  readonly fallback?: string;
}

// =============================================================================
// Helpers
// =============================================================================

/**
 * Resolve a supported input into a valid Date instance.
 *
 * Returns null for missing or invalid values.
 */
function resolveDate(
  value: JourneyDateProps['value'],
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

/**
 * Compose optional CSS classes without adding dependencies.
 */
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

export function JourneyDate({
  value,
  locale,
  fallback = '—',
  className,
  ...props
}: JourneyDateProps) {
  const date = resolveDate(value);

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

  const formattedDate = new Intl.DateTimeFormat(
    locale,
    {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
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
      {formattedDate}
    </time>
  );
}
