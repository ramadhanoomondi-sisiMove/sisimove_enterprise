
/* -----------------------------------------------------------------------------
 * sisiMove — Admin Audit Event Timestamp
 * -----------------------------------------------------------------------------
 *
 * Responsibilities:
 * - Display an audit event occurrence timestamp.
 * - Provide machine-readable datetime markup.
 * - Format date and time consistently.
 * - Handle invalid timestamps safely.
 *
 * -----------------------------------------------------------------------------
 */

import {
  cn,
} from '@/foundation/utils/cn';


// =============================================================================
// Props
// =============================================================================

export interface AdminAuditEventTimestampProps {
  readonly occurredAt: string;
  readonly locale?: string;
  readonly className?: string;
  readonly showTimeZone?: boolean;
}


// =============================================================================
// Component
// =============================================================================

export function AdminAuditEventTimestamp({
  occurredAt,
  locale = 'en-KE',
  className,
  showTimeZone = true,
}: AdminAuditEventTimestampProps) {
  const timestamp = new Date(occurredAt);

  const isValid = Number.isFinite(timestamp.getTime());

  if (!isValid) {
    return (
      <span
        className={cn(
          'text-sm text-[var(--danger)]',
          className,
        )}
        role="status"
      >
        Invalid timestamp
      </span>
    );
  }

  const formatted = new Intl.DateTimeFormat(locale, {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    ...(showTimeZone
      ? { timeZoneName: 'short' as const }
      : {}),
  }).format(timestamp);

  const isoTimestamp = timestamp.toISOString();

  return (
    <time
      dateTime={isoTimestamp}
      title={isoTimestamp}
      className={cn(
        'whitespace-nowrap',
        'text-sm text-[var(--foreground-secondary)]',
        className,
      )}
    >
      {formatted}
    </time>
  );
}


// =============================================================================
// Default Export
// =============================================================================

export default AdminAuditEventTimestamp;
