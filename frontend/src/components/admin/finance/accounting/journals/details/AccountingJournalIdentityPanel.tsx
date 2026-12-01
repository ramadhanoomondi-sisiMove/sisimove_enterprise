import {
  AccountingJournalStatusBadge,
  AccountingPublicId,
} from '../../shared';

import type {
  AdminAccountingJournal,
} from '@/features/admin/finance/accounting/models/admin-accounting-journal.model';

interface Props {
  readonly journal: AdminAccountingJournal;
}

export function AccountingJournalIdentityPanel({ journal }: Props) {
  return (
    <section className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-5">
      <h2 className="text-sm font-semibold text-[var(--foreground)]">
        Journal identity
      </h2>

      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        <div>
          <p className="text-xs text-[var(--foreground-secondary)]">
            Journal public ID
          </p>
          <div className="mt-1">
            <AccountingPublicId publicId={journal.publicId} />
          </div>
        </div>

        <div>
          <p className="text-xs text-[var(--foreground-secondary)]">
            Status
          </p>
          <div className="mt-1">
            <AccountingJournalStatusBadge status={journal.status} />
          </div>
        </div>

        <div>
          <p className="text-xs text-[var(--foreground-secondary)]">
            Currency
          </p>
          <p className="mt-1 text-sm font-medium text-[var(--foreground)]">
            {journal.currency}
          </p>
        </div>
      </div>
    </section>
  );
}