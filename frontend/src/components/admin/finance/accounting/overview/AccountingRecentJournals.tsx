import { AccountingJournalStatusBadge } from '../shared/AccountingJournalStatusBadge';
import { AccountingPublicId } from '../shared/AccountingPublicId';
import { AccountingDate } from '../shared/AccountingDate';

import type { AdminAccountingJournal } from '@/features/admin/finance/accounting/models/admin-accounting-journal.model';

export interface AccountingRecentJournalsProps {
  readonly journals: readonly AdminAccountingJournal[];
  readonly limit?: number;
  readonly className?: string;
}

export function AccountingRecentJournals({
  journals,
  limit = 5,
  className = '',
}: AccountingRecentJournalsProps) {
  const recentJournals = [...journals]
    .sort(
      (a, b) =>
        new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
    )
    .slice(0, Math.max(0, limit));

  return (
    <section
      className={[
        'rounded-xl border border-[var(--border)] bg-[var(--surface)] p-5',
        className,
      ].join(' ')}
      aria-labelledby="accounting-recent-journals-title"
    >
      <h2
        id="accounting-recent-journals-title"
        className="text-base font-semibold text-[var(--foreground)]"
      >
        Recent journals
      </h2>

      <p className="mt-1 text-sm text-[var(--foreground-muted)]">
        Latest journal records in the current query result
      </p>

      {recentJournals.length === 0 ? (
        <p className="mt-5 text-sm text-[var(--foreground-muted)]">
          No journals were returned.
        </p>
      ) : (
        <ul className="mt-4 divide-y divide-[var(--border-subtle)]">
          {recentJournals.map((journal) => (
            <li
              key={journal.publicId}
              className="flex flex-wrap items-center justify-between gap-3 py-3"
            >
              <div className="min-w-0">
                <p className="text-sm font-medium text-[var(--foreground)]">
                  <AccountingPublicId publicId={journal.publicId} />
                </p>

                <p className="mt-1 text-xs text-[var(--foreground-muted)]">
                  Created <AccountingDate value={journal.createdAt} />
                </p>
              </div>

              <AccountingJournalStatusBadge status={journal.status} />
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}