import type {
  AdminAccountingJournalLine,
} from '@/features/admin/finance/accounting/models/admin-accounting-journal-line.model';

import { AccountingJournalLineTableRow } from './AccountingJournalLineTableRow';

interface Props {
  readonly lines: readonly AdminAccountingJournalLine[];
}

export function AccountingJournalLinesTable({ lines }: Props) {
  if (lines.length === 0) {
    return (
      <div className="rounded-lg border border-dashed border-[var(--border)] px-4 py-8 text-center">
        <p className="text-sm font-medium text-[var(--foreground)]">
          No journal lines
        </p>

        <p className="mt-1 text-sm text-[var(--foreground-secondary)]">
          This entry does not currently contain any lines.
        </p>
      </div>
    );
  }

  return (
    <div className="overflow-x-auto rounded-lg border border-[var(--border)]">
      <table className="w-full min-w-[850px] text-left">
        <thead className="bg-[var(--background-subtle)]">
          <tr className="text-xs font-medium text-[var(--foreground-secondary)]">
            <th className="px-4 py-3">Line ID</th>
            <th className="px-4 py-3">Type</th>
            <th className="px-4 py-3">Account reference</th>
            <th className="px-4 py-3 text-right">Amount</th>
            <th className="px-4 py-3">Description</th>
          </tr>
        </thead>

        <tbody>
          {lines.map((line) => (
            <AccountingJournalLineTableRow
              key={line.publicId}
              line={line}
            />
          ))}
        </tbody>
      </table>
    </div>
  );
}