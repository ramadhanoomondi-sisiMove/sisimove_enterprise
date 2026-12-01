import { AccountingPublicId } from '../../shared';

import type {
  AdminAccountingJournalLine,
} from '@/features/admin/finance/accounting/models/admin-accounting-journal-line.model';

interface Props {
  readonly line: AdminAccountingJournalLine;
}

export function AccountingJournalLineAccountReference({
  line,
}: Props) {
  return (
    <div>
      <p className="text-xs text-[var(--foreground-secondary)]">
        Account reference
      </p>

      <div className="mt-1">
        <AccountingPublicId publicId={line.accountId} />
      </div>

      <p className="mt-1 text-xs text-[var(--foreground-secondary)]">
        Internal account ID
      </p>
    </div>
  );
}