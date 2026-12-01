import type {
  AdminAccountingJournal,
} from '@/features/admin/finance/accounting/models/admin-accounting-journal.model';

import { AccountingJournalEntryList } from '../entries/AccountingJournalEntryList';

interface Props {
  readonly journal: AdminAccountingJournal;
}

export function AccountingJournalEntriesPanel({ journal }: Props) {
  return (
    <section className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-sm font-semibold text-[var(--foreground)]">
            Journal entries
          </h2>
          <p className="mt-1 text-xs text-[var(--foreground-secondary)]">
            {journal.entries.length}{' '}
            {journal.entries.length === 1 ? 'entry' : 'entries'}
          </p>
        </div>
      </div>

      <div className="mt-4">
        <AccountingJournalEntryList entries={journal.entries} />
      </div>
    </section>
  );
}