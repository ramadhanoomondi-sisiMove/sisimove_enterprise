import type {
  AdminAccountingJournalEntry,
} from '@/features/admin/finance/accounting/models/admin-accounting-journal-entry.model';

import { AccountingJournalEntryCard } from './AccountingJournalEntryCard';

interface Props {
  readonly entries: readonly AdminAccountingJournalEntry[];
}

export function AccountingJournalEntryList({ entries }: Props) {
  if (entries.length === 0) {
    return (
      <div className="rounded-lg border border-dashed border-[var(--border)] px-4 py-8 text-center">
        <p className="text-sm font-medium text-[var(--foreground)]">
          No journal entries
        </p>
        <p className="mt-1 text-sm text-[var(--foreground-secondary)]">
          This journal does not currently contain any entries.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {entries.map((entry) => (
        <AccountingJournalEntryCard
          key={entry.publicId}
          entry={entry}
        />
      ))}
    </div>
  );
}