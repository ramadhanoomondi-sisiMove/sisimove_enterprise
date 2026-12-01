import { Badge } from '@/components/ui';

import { formatCurrency } from '@/foundation/formatters/currency';

import type {
  AdminAccountingJournal,
} from '@/features/admin/finance/accounting/models/admin-accounting-journal.model';

interface Props {
  readonly journal: AdminAccountingJournal;
}

export function AccountingJournalBalancePanel({ journal }: Props) {
  return (
    <section className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-sm font-semibold text-[var(--foreground)]">
          Journal balance
        </h2>

        <Badge variant={journal.isBalanced ? 'success' : 'danger'}>
          {journal.isBalanced ? 'Balanced' : 'Unbalanced'}
        </Badge>
      </div>

      <div className="mt-5 grid gap-4 sm:grid-cols-3">
        <div>
          <p className="text-xs text-[var(--foreground-secondary)]">
            Total debit
          </p>
          <p className="mt-1 text-lg font-semibold tabular-nums text-[var(--foreground)]">
            {formatCurrency(journal.totalDebit, journal.currency)}
          </p>
        </div>

        <div>
          <p className="text-xs text-[var(--foreground-secondary)]">
            Total credit
          </p>
          <p className="mt-1 text-lg font-semibold tabular-nums text-[var(--foreground)]">
            {formatCurrency(journal.totalCredit, journal.currency)}
          </p>
        </div>

        <div>
          <p className="text-xs text-[var(--foreground-secondary)]">
            Balance difference
          </p>
          <p className="mt-1 text-lg font-semibold tabular-nums text-[var(--foreground)]">
            {formatCurrency(journal.balanceDifference, journal.currency)}
          </p>
        </div>
      </div>

      <div className="mt-4 border-t border-[var(--border)] pt-3">
        <p className="text-xs text-[var(--foreground-secondary)]">
          Backend balance indicator
        </p>
        <p className="mt-1 text-sm text-[var(--foreground)]">
          {journal.isUnbalanced
            ? 'The journal is marked as unbalanced.'
            : 'The journal is not marked as unbalanced.'}
        </p>
      </div>
    </section>
  );
}