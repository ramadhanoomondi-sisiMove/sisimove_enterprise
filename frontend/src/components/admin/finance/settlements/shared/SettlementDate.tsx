
import {
  formatDate,
  formatDateTime,
} from '@/foundation';

// -----------------------------------------------------------------------------
// sisiMove Admin — Settlement Date
// -----------------------------------------------------------------------------

export interface SettlementDateProps {
  readonly value?: string | Date | null;
  readonly includeTime?: boolean;
  readonly className?: string;
}

export function SettlementDate({
  value,
  includeTime = false,
  className,
}: SettlementDateProps) {
  if (!value) {
    return (
      <span className="text-[var(--foreground-muted)]">
        —
      </span>
    );
  }

  const formattedDate = includeTime
    ? formatDateTime(value)
    : formatDate(value);

  return (
    <time
      dateTime={
        value instanceof Date
          ? value.toISOString()
          : value
      }
      className={[
        'text-sm',
        'text-[var(--foreground-secondary)]',
        className,
      ].filter(Boolean).join(' ')}
    >
      {formattedDate}
    </time>
  );
}
