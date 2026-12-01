import { Badge } from '@/components/ui';

import { formatDateTime } from '@/foundation';

import type {
  AdminAccountingJournal,
} from '@/features/admin/finance/accounting/models/admin-accounting-journal.model';

interface Props {
  readonly journal: AdminAccountingJournal;
}

export function AccountingJournalPostingStatus({
  journal,
}: Props) {
  const statusLabel = journal.isDraft
    ? 'Draft'
    : journal.isPosted
      ? 'Posted'
      : journal.isReversed
        ? 'Reversed'
        : journal.status;

  const statusVariant = journal.isPosted
    ? 'success'
    : journal.isDraft
      ? 'warning'
      : 'default';

  return (
    <section className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-sm font-semibold text-[var(--foreground)]">
          Posting status
        </h2>

        <Badge variant={statusVariant}>
          {statusLabel}
        </Badge>
      </div>

      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        <div>
          <p className="text-xs text-[var(--foreground-secondary)]">
            Posting timestamp
          </p>

          <p className="mt-1 text-sm text-[var(--foreground)]">
            {journal.postedAt
              ? formatDateTime(journal.postedAt)
              : 'Not recorded'}
          </p>
        </div>

        <div>
          <p className="text-xs text-[var(--foreground-secondary)]">
            Reversal timestamp
          </p>

          <p className="mt-1 text-sm text-[var(--foreground)]">
            {journal.reversedAt
              ? formatDateTime(journal.reversedAt)
              : 'Not recorded'}
          </p>
        </div>
      </div>

      <div className="mt-4 border-t border-[var(--border)] pt-3">
        <p className="text-xs text-[var(--foreground-secondary)]">
          Posting capability
        </p>

        <p className="mt-1 text-sm text-[var(--foreground)]">
          {journal.canBePosted
            ? 'The backend currently reports that this journal can be posted.'
            : 'The backend currently reports that this journal cannot be posted.'}
        </p>
      </div>
    </section>
  );
}