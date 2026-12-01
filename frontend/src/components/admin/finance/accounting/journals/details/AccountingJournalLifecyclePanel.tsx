import { Badge, Button } from '@/components/ui';

import type {
  AdminAccountingJournal,
} from '@/features/admin/finance/accounting/models/admin-accounting-journal.model';

export type AccountingJournalLifecycleAction =
  | 'post'
  | 'reverse';

interface Props {
  readonly journal: AdminAccountingJournal;
  readonly onAction: (action: AccountingJournalLifecycleAction) => void;
  readonly disabled?: boolean;
}

export function AccountingJournalLifecyclePanel({
  journal,
  onAction,
  disabled = false,
}: Props) {
  return (
    <section className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-sm font-semibold text-[var(--foreground)]">
          Lifecycle
        </h2>

        {journal.isDraft && <Badge variant="warning">Draft</Badge>}
        {journal.isPosted && <Badge variant="success">Posted</Badge>}
        {journal.isReversed && <Badge variant="default">Reversed</Badge>}
      </div>

      <div className="mt-4 grid gap-3 sm:grid-cols-2">
        <div className="flex items-center justify-between gap-3">
          <span className="text-sm text-[var(--foreground-secondary)]">
            Mutable
          </span>
          <Badge variant={journal.isMutable ? 'success' : 'default'}>
            {journal.isMutable ? 'Yes' : 'No'}
          </Badge>
        </div>

        <div className="flex items-center justify-between gap-3">
          <span className="text-sm text-[var(--foreground-secondary)]">
            Can be posted
          </span>
          <Badge variant={journal.canBePosted ? 'success' : 'default'}>
            {journal.canBePosted ? 'Yes' : 'No'}
          </Badge>
        </div>

        <div className="flex items-center justify-between gap-3">
          <span className="text-sm text-[var(--foreground-secondary)]">
            Can be reversed
          </span>
          <Badge variant={journal.canBeReversed ? 'success' : 'default'}>
            {journal.canBeReversed ? 'Yes' : 'No'}
          </Badge>
        </div>

        <div className="flex items-center justify-between gap-3">
          <span className="text-sm text-[var(--foreground-secondary)]">
            Aggregate can post
          </span>
          <Badge variant={journal.canPost ? 'success' : 'default'}>
            {journal.canPost ? 'Yes' : 'No'}
          </Badge>
        </div>
      </div>

      {(journal.canBePosted || journal.canBeReversed) && (
        <div className="mt-5 flex flex-wrap gap-2 border-t border-[var(--border)] pt-4">
          {journal.canBePosted && (
            <Button
              onClick={() => onAction('post')}
              disabled={disabled}
            >
              Post journal
            </Button>
          )}

          {journal.canBeReversed && (
            <Button
              variant="outline"
              onClick={() => onAction('reverse')}
              disabled={disabled}
            >
              Reverse journal
            </Button>
          )}
        </div>
      )}
    </section>
  );
}