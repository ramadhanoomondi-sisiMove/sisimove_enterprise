import { Badge } from '@/components/ui';

import type {
  AdminAccountingJournal,
} from '@/features/admin/finance/accounting/models/admin-accounting-journal.model';

interface Props {
  readonly journal: AdminAccountingJournal;
}

export function AccountingJournalBalanceSummary({ journal }: Props) {
  return (
    <section className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-sm font-semibold text-[var(--foreground)]">
            Balance summary
          </h2>
          <p className="mt-1 text-xs text-[var(--foreground-secondary)]">
            Journal balance state supplied by the accounting service.
          </p>
        </div>

        <Badge variant={journal.isBalanced ? 'success' : 'danger'}>
          {journal.isBalanced ? 'Balanced' : 'Unbalanced'}
        </Badge>
      </div>

      <div className="mt-4 grid gap-3 sm:grid-cols-2">
        <div className="rounded-lg bg-[var(--background-subtle)] p-4">
          <p className="text-xs text-[var(--foreground-secondary)]">
            Balance difference
          </p>
          <p className="mt-2 text-xl font-semibold tabular-nums text-[var(--foreground)]">
            {journal.balanceDifference}
          </p>
          <p className="mt-1 text-xs text-[var(--foreground-secondary)]">
            {journal.currency}
          </p>
        </div>

        <div className="rounded-lg bg-[var(--background-subtle)] p-4">
          <p className="text-xs text-[var(--foreground-secondary)]">
            Balance classification
          </p>
          <p className="mt-2 text-sm font-medium text-[var(--foreground)]">
            {journal.isBalanced
              ? 'The journal is balanced.'
              : 'The journal is unbalanced.'}
          </p>
          <p className="mt-1 text-xs text-[var(--foreground-secondary)]">
            Backend-reported state
          </p>
        </div>
      </div>
    </section>
  );
}