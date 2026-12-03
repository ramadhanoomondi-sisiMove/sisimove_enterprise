import type { AdminAccountingJournal } from '@/features/admin/finance/accounting/models/admin-accounting-journal.model';

export interface AccountingJournalActivityProps {
  readonly journals: readonly AdminAccountingJournal[];
  readonly className?: string;
}

export function AccountingJournalActivity({
  journals,
  className = '',
}: AccountingJournalActivityProps) {
  const draftCount = journals.filter((journal) => journal.isDraft).length;
  const postedCount = journals.filter((journal) => journal.isPosted).length;
  const reversedCount = journals.filter((journal) => journal.isReversed).length;
  const unbalancedCount = journals.filter((journal) => journal.isUnbalanced).length;

  const items = [
    { label: 'Draft', value: draftCount },
    { label: 'Posted', value: postedCount },
    { label: 'Reversed', value: reversedCount },
    { label: 'Unbalanced', value: unbalancedCount },
  ];

  return (
    <section
      className={[
        'rounded-xl border border-[var(--border)] bg-[var(--surface)] p-5',
        className,
      ].join(' ')}
      aria-labelledby="accounting-journal-activity-title"
    >
      <h2
        id="accounting-journal-activity-title"
        className="text-base font-semibold text-[var(--foreground)]"
      >
        Journal activity
      </h2>

      <p className="mt-1 text-sm text-[var(--foreground-muted)]">
        Status breakdown of journals in the current query result
      </p>

      <dl className="mt-5 grid grid-cols-2 gap-4">
        {items.map((item) => (
          <div key={item.label} className="rounded-lg bg-[var(--background-subtle)] p-4">
            <dt className="text-sm text-[var(--foreground-secondary)]">
              {item.label}
            </dt>
            <dd className="mt-1 text-xl font-semibold tabular-nums text-[var(--foreground)]">
              {item.value}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}