import { formatDateTime } from '@/foundation';

import type {
  AdminAccountingJournalEntry,
} from '@/features/admin/finance/accounting/models/admin-accounting-journal-entry.model';

interface Props {
  readonly entry: AdminAccountingJournalEntry;
}

export function AccountingJournalEntryAuditInformation({
  entry,
}: Props) {
  return (
    <div className="grid gap-3 border-t border-[var(--border)] pt-3 sm:grid-cols-2">
      <div>
        <p className="text-xs text-[var(--foreground-secondary)]">
          Created at
        </p>
        <p className="mt-1 text-sm text-[var(--foreground)]">
          {formatDateTime(entry.createdAt)}
        </p>
      </div>

      <div>
        <p className="text-xs text-[var(--foreground-secondary)]">
          Last updated
        </p>
        <p className="mt-1 text-sm text-[var(--foreground)]">
          {formatDateTime(entry.updatedAt)}
        </p>
      </div>
    </div>
  );
}