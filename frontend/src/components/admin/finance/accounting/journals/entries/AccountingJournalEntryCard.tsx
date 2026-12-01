import { Badge } from '@/components/ui';

import type {
  AdminAccountingJournalEntry,
} from '@/features/admin/finance/accounting/models/admin-accounting-journal-entry.model';

import { AccountingJournalEntryDetails } from './AccountingJournalEntryDetails';

interface Props {
  readonly entry: AdminAccountingJournalEntry;
}

export function AccountingJournalEntryCard({ entry }: Props) {
  return (
    <article className="rounded-lg border border-[var(--border)] bg-[var(--surface)] p-4">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <h3 className="text-sm font-semibold text-[var(--foreground)]">
          Journal entry
        </h3>

        <Badge variant={entry.hasLines ? 'success' : 'warning'}>
          {entry.hasLines
            ? `${entry.lineCount} ${entry.lineCount === 1 ? 'line' : 'lines'}`
            : 'No lines'}
        </Badge>
      </div>

      <AccountingJournalEntryDetails entry={entry} />
    </article>
  );
}