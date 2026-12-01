import { formatDateTime } from '@/foundation';

import type {
  AdminAccountingJournal,
} from '@/features/admin/finance/accounting/models/admin-accounting-journal.model';

interface Props {
  readonly journal: AdminAccountingJournal;
}

export function AccountingJournalReversalInformation({
  journal,
}: Props) {
  return (
    <section className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-5">
      <h2 className="text-sm font-semibold text-[var(--foreground)]">
        Reversal information
      </h2>

      {journal.reversedAt ? (
        <div className="mt-4">
          <p className="text-xs text-[var(--foreground-secondary)]">
            Reversed at
          </p>
          <p className="mt-1 text-sm font-medium text-[var(--foreground)]">
            {formatDateTime(journal.reversedAt)}
          </p>
        </div>
      ) : (
        <p className="mt-3 text-sm text-[var(--foreground-secondary)]">
          This journal has no recorded reversal timestamp.
        </p>
      )}
    </section>
  );
}