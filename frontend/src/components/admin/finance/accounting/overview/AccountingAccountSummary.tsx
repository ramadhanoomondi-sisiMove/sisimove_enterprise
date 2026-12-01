import type { AdminAccountingAccount } from '@/features/admin/finance/accounting/models/admin-accounting-account.model';

export interface AccountingAccountSummaryProps {
  readonly accounts: readonly AdminAccountingAccount[];
  readonly className?: string;
}

export function AccountingAccountSummary({
  accounts,
  className = '',
}: AccountingAccountSummaryProps) {
  const active = accounts.filter((account) => account.isActive);
  const inactive = accounts.filter((account) => account.isInactive);
  const closed = accounts.filter((account) => account.isClosed);
  const postingAccounts = accounts.filter((account) => account.canReceivePostings);

  const accountTypes = [
    'ASSET',
    'LIABILITY',
    'EQUITY',
    'REVENUE',
    'EXPENSE',
  ] as const;

  return (
    <section
      className={[
        'rounded-xl border border-[var(--border)] bg-[var(--surface)] p-5',
        className,
      ].join(' ')}
      aria-labelledby="accounting-account-summary-title"
    >
      <h2
        id="accounting-account-summary-title"
        className="text-base font-semibold text-[var(--foreground)]"
      >
        Chart of accounts
      </h2>

      <p className="mt-1 text-sm text-[var(--foreground-muted)]">
        Account breakdown from the current query result
      </p>

      <dl className="mt-5 grid grid-cols-2 gap-4">
        <div>
          <dt className="text-sm text-[var(--foreground-secondary)]">Active</dt>
          <dd className="mt-1 text-xl font-semibold tabular-nums text-[var(--foreground)]">
            {active.length}
          </dd>
        </div>

        <div>
          <dt className="text-sm text-[var(--foreground-secondary)]">Can receive postings</dt>
          <dd className="mt-1 text-xl font-semibold tabular-nums text-[var(--foreground)]">
            {postingAccounts.length}
          </dd>
        </div>

        <div>
          <dt className="text-sm text-[var(--foreground-secondary)]">Inactive</dt>
          <dd className="mt-1 text-lg font-medium tabular-nums text-[var(--foreground)]">
            {inactive.length}
          </dd>
        </div>

        <div>
          <dt className="text-sm text-[var(--foreground-secondary)]">Closed</dt>
          <dd className="mt-1 text-lg font-medium tabular-nums text-[var(--foreground)]">
            {closed.length}
          </dd>
        </div>
      </dl>

      <div className="mt-5 border-t border-[var(--border-subtle)] pt-4">
        <h3 className="text-sm font-medium text-[var(--foreground)]">
          Account types
        </h3>

        <ul className="mt-3 space-y-2">
          {accountTypes.map((type) => {
            const count = accounts.filter((account) => account.type === type).length;

            return (
              <li
                key={type}
                className="flex items-center justify-between text-sm"
              >
                <span className="text-[var(--foreground-secondary)]">{type}</span>
                <span className="font-medium tabular-nums text-[var(--foreground)]">
                  {count}
                </span>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}