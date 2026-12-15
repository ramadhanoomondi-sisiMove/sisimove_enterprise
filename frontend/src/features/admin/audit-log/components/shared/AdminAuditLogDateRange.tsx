// -----------------------------------------------------------------------------
// sisiMove — Admin Audit Log Date Range
// -----------------------------------------------------------------------------
//
// Responsibilities:
// - Display a supplied date range.
// - Format dates consistently for the Audit Log interface.
// - Handle missing or invalid dates safely.
// - Perform no filtering or data fetching.
//
// -----------------------------------------------------------------------------

export interface AdminAuditLogDateRangeProps {
  readonly from?: string | null;
  readonly to?: string | null;
  readonly locale?: string;
  readonly className?: string;
}

function formatDate(
  value: string | null | undefined,
  locale: string,
): string {
  if (!value) {
    return 'Not specified';
  }

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return 'Invalid date';
  }

  return new Intl.DateTimeFormat(locale, {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  }).format(date);
}

export function AdminAuditLogDateRange({
  from,
  to,
  locale = 'en-KE',
  className,
}: AdminAuditLogDateRangeProps) {
  return (
    <div
      className={[
        'inline-flex flex-wrap items-center gap-2',
        'text-sm text-[var(--foreground-secondary)]',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
      aria-label="Audit event date range"
    >
      <time dateTime={from ?? undefined}>
        {formatDate(from, locale)}
      </time>

      <span aria-hidden="true" className="text-[var(--foreground-muted)]">
        –
      </span>

      <time dateTime={to ?? undefined}>
        {formatDate(to, locale)}
      </time>
    </div>
  );
}