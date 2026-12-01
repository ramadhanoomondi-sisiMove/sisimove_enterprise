import { formatCurrency } from '@/foundation/formatters/currency';

import type {
  AdminAccountingJournal,
} from '@/features/admin/finance/accounting/models/admin-accounting-journal.model';

interface Props {
  readonly journal: AdminAccountingJournal;
}

export function AccountingJournalDebitCreditSummary({
  journal,
}: Props) {
  return (
    <section className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-5">
      <h2 className="text-sm font-semibold text-[var(--foreground)]">
        Debit and credit totals
      </h2>

      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        <div className="rounded-lg border border-[var(--border)] p-4">
          <p className="text-xs text-[var(--foreground-secondary)]">
            Total debit
          </p>

          <p className="mt-2 text-xl font-semibold tabular-nums text-[var(--foreground)]">
            {formatCurrency(journal.totalDebit, journal.currency)}
          </p>
        </div>

        <div className="rounded-lg border border-[var(--border)] p-4">
          <p className="text-xs text-[var(--foreground-secondary)]">
            Total credit
          </p>

          <p className="mt-2 text-xl font-semibold tabular-nums text-[var(--foreground)]">
            {formatCurrency(journal.totalCredit, journal.currency)}
          </p>
        </div>
      </div>
    </section>
  );
}