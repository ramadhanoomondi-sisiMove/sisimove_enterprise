import Link from 'next/link';

import { ADMIN_ROUTES } from '@/foundation/routing/admin-routes';

import type {
  AdminAccountingJournal,
} from '@/features/admin/finance/accounting/models/admin-accounting-journal.model';

interface Props {
  readonly journal: AdminAccountingJournal;
}

export function AccountingJournalPeriodPanel({ journal }: Props) {
  return (
    <section className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-5">
      <h2 className="text-sm font-semibold text-[var(--foreground)]">
        Accounting period
      </h2>

      <div className="mt-4">
        {journal.hasPeriod && journal.periodPublicId ? (
          <div>
            <p className="text-xs text-[var(--foreground-secondary)]">
              Period public ID
            </p>

            <Link
              href={ADMIN_ROUTES.FINANCE_ACCOUNTING_PERIOD(
                journal.periodPublicId,
              )}
              className="mt-1 inline-flex text-sm font-medium text-[var(--brand)] hover:underline"
            >
              {journal.periodPublicId}
            </Link>
          </div>
        ) : (
          <p className="text-sm text-[var(--foreground-secondary)]">
            No accounting period is associated with this journal.
          </p>
        )}
      </div>
    </section>
  );
}