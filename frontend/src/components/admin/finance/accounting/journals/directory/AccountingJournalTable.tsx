import type {
  AdminAccountingJournal,
} from '@/features/admin/finance/accounting/models/admin-accounting-journal.model';

import { AccountingEmptyState } from '../../shared';
import { AccountingJournalTableRow } from './AccountingJournalTableRow';

interface Props {
  readonly journals: readonly AdminAccountingJournal[];
}

export function AccountingJournalTable({ journals }: Props) {
  if (journals.length === 0) {
    return (
      <AccountingEmptyState
        title="No journals found"
        description="No accounting journals match the selected search and filters."
      />
    );
  }

  return (
    <div className="overflow-x-auto rounded-lg border border-[var(--border)]">
      <table className="w-full min-w-[850px] text-left">
        <thead className="bg-[var(--background-subtle)]">
          <tr className="text-xs font-medium text-[var(--foreground-secondary)]">
            <th className="px-4 py-3">Journal</th>
            <th className="px-4 py-3">Status</th>
            <th className="px-4 py-3">Currency</th>
            <th className="px-4 py-3 text-right">Total debit</th>
            <th className="px-4 py-3 text-right">Total credit</th>
            <th className="px-4 py-3">Created</th>
          </tr>
        </thead>

        <tbody>
          {journals.map((journal) => (
            <AccountingJournalTableRow
              key={journal.publicId}
              journal={journal}
            />
          ))}
        </tbody>
      </table>
    </div>
  );
}