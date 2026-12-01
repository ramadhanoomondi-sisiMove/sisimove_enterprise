import { formatCurrency } from '@/foundation/formatters/currency';

import type {
  AdminAccountingJournalLine,
} from '@/features/admin/finance/accounting/models/admin-accounting-journal-line.model';

interface Props {
  readonly line: AdminAccountingJournalLine;
}

export function AccountingJournalLineAmount({ line }: Props) {
  return (
    <div>
      <p className="text-xs text-[var(--foreground-secondary)]">
        Amount
      </p>

      <p className="mt-1 text-sm font-semibold tabular-nums text-[var(--foreground)]">
        {formatCurrency(line.amount, line.currency)}
      </p>
    </div>
  );
}