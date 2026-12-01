
import { AccountingDate } from './AccountingDate';

export interface AccountingDateRangeProps {
  readonly from?: string | Date | null;
  readonly to?: string | Date | null;
  readonly separator?: string;
  readonly includeTime?: boolean;
  readonly fallback?: string;
  readonly className?: string;
}

export function AccountingDateRange({
  from,
  to,
  separator = '–',
  includeTime = false,
  fallback = '—',
  className,
}: AccountingDateRangeProps) {
  return (
    <span
      className={[
        'inline-flex flex-wrap items-center gap-2',
        className,
      ].filter(Boolean).join(' ')}
    >
      <AccountingDate
        value={from}
        includeTime={includeTime}
        fallback={fallback}
      />

      <span
        aria-hidden="true"
        className="text-xs text-[var(--foreground-muted)]"
      >
        {separator}
      </span>

      <AccountingDate
        value={to}
        includeTime={includeTime}
        fallback={fallback}
      />
    </span>
  );
}
