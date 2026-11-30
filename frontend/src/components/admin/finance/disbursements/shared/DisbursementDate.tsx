
/**
 * -----------------------------------------------------------------------------
 * sisiMove Admin — Disbursement Date
 * -----------------------------------------------------------------------------
 *
 * Presents a backend lifecycle or audit timestamp.
 *
 * Formatting is delegated to the shared date formatter.
 * -----------------------------------------------------------------------------
 */

import {
  formatDate,
  formatDateTime,
} from '@/foundation';

import { cn } from '@/foundation/utils/cn';

// =============================================================================
// Component
// =============================================================================

export interface DisbursementDateProps {
  readonly value: string | Date;
  readonly includeTime?: boolean;
  readonly className?: string;
}

export function DisbursementDate({
  value,
  includeTime = false,
  className,
}: DisbursementDateProps) {
  const formattedValue = includeTime
    ? formatDateTime(value)
    : formatDate(value);

  return (
    <time
      dateTime={
        value instanceof Date
          ? value.toISOString()
          : value
      }
      className={cn(
        'text-sm',
        'tabular-nums',
        'text-[var(--foreground-secondary)]',
        className,
      )}
    >
      {formattedValue}
    </time>
  );
}
