import { AccountingPeriodStatusBadge } from '../shared/AccountingPeriodStatusBadge';
import { AccountingDate } from '../shared/AccountingDate';

import type { AdminAccountingPeriod } from '@/features/admin/finance/accounting';

export interface AccountingPeriodSummaryProps {
  readonly periods: readonly AdminAccountingPeriod[];
  readonly className?: string;
}

export function AccountingPeriodSummary({
  periods,
  className = '',
}: AccountingPeriodSummaryProps) {
  const openPeriods = periods.filter((period) => period.isOpen);
  const closedPeriods = periods.filter((period) => period.isClosed);

  return (
    <section
      className={[
        'rounded-xl border border-[var(--border)] bg-[var(--surface)] p-5',
        className,
      ].join(' ')}
      aria-labelledby="accounting-period-summary-title"
    >
      <h2
        id="accounting-period-summary-title"
        className="text-base font-semibold text-[var(--foreground)]"
      >
        Accounting periods
      </h2>

      <p className="mt-1 text-sm text-[var(--foreground-muted)]">
        Periods returned by the current query
      </p>

      <div className="mt-4 grid grid-cols-2 gap-4">
        <div>
          <p className="text-sm text-[var(--foreground-secondary)]">Open</p>
          <p className="mt-1 text-xl font-semibold tabular-nums text-[var(--foreground)]">
            {openPeriods.length}
          </p>
        </div>

        <div>
          <p className="text-sm text-[var(--foreground-secondary)]">Closed</p>
          <p className="mt-1 text-xl font-semibold tabular-nums text-[var(--foreground)]">
            {closedPeriods.length}
          </p>
        </div>
      </div>

      {periods.length === 0 ? (
        <p className="mt-5 text-sm text-[var(--foreground-muted)]">
          No accounting periods were returned.
        </p>
      ) : (
        <ul className="mt-5 divide-y divide-[var(--border-subtle)]">
          {periods.slice(0, 5).map((period) => (
            <li
              key={period.publicId}
              className="flex flex-wrap items-center justify-between gap-3 py-3"
            >
              <div>
                <p className="text-sm font-medium text-[var(--foreground)]">
                  {period.name}
                </p>
                <p className="mt-1 text-xs text-[var(--foreground-muted)]">
                  <AccountingDate value={period.startsAt} /> –{' '}
                  <AccountingDate value={period.endsAt} />
                </p>
              </div>

              <AccountingPeriodStatusBadge status={period.status} />
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}