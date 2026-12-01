import {
  AccountingPublicId,
} from '../../shared';

import type {
  AdminAccountingJournalEntry,
} from '@/features/admin/finance/accounting/models/admin-accounting-journal-entry.model';

import { AccountingJournalEntryDate } from './AccountingJournalEntryDate';
import { AccountingJournalEntryDescription } from './AccountingJournalEntryDescription';
import { AccountingJournalEntryAuditInformation } from './AccountingJournalEntryAuditInformation';

interface Props {
  readonly entry: AdminAccountingJournalEntry;
}

export function AccountingJournalEntryDetails({ entry }: Props) {
  return (
    <div className="space-y-4">
      <div>
        <p className="text-xs text-[var(--foreground-secondary)]">
          Entry public ID
        </p>
        <div className="mt-1">
          <AccountingPublicId publicId={entry.publicId} />
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <AccountingJournalEntryDate entryDate={entry.entryDate} />

        <div>
          <p className="text-xs text-[var(--foreground-secondary)]">
            Journal lines
          </p>
          <p className="mt-1 text-sm font-medium text-[var(--foreground)]">
            {entry.lineCount}
          </p>
        </div>
      </div>

      <AccountingJournalEntryDescription
        description={entry.description}
        hasDescription={entry.hasDescription}
      />

      <AccountingJournalEntryAuditInformation entry={entry} />
    </div>
  );
}