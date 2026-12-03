import type { AdminAccountingJournal } from '@/features/admin/finance/accounting/models/admin-accounting-journal.model';

export interface AccountingPostingSummaryProps {
  readonly journals: readonly AdminAccountingJournal[];
  readonly className?: string;
}

export function AccountingPostingSummary({
  journals,
  className = '',
}: AccountingPostingSummaryProps) {
  const posted = journals.filter((journal) => journal.isPosted);
  const reversible = posted.filter((journal) => journal.canBeReversed);
  const eligibleDrafts = journals.filter((journal) => journal.canBePosted);
  const unbalanced = journals.filter((journal) => journal.isUnbalanced);

  const metrics = [
    { label: 'Posted journals', value: posted.length },
    { label: 'Drafts eligible for posting', value: eligibleDrafts.length },
    { label: 'Posted journals eligible for reversal', value: reversible.length },
    { label: 'Unbalanced journals', value: unbalanced.length },
  ];

  return (
    <section
      className={[
        'rounded-xl border border-[var(--border)] bg-[var(--surface)] p-5',
        className,
      ].join(' ')}
      aria-labelledby="accounting-posting-summary-title"
    >
      <h2
        id="accounting-posting-summary-title"
        className="text-base font-semibold text-[var(--foreground)]"
      >
        Posting summary
      </h2>

      <p className="mt-1 text-sm text-[var(--foreground-muted)]">
        Backend-provided journal capabilities in the current query result
      </p>

      <dl className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
        {metrics.map((metric) => (
          <div key={metric.label}>
            <dt className="text-sm text-[var(--foreground-secondary)]">
              {metric.label}
            </dt>
            <dd className="mt-1 text-xl font-semibold tabular-nums text-[var(--foreground)]">
              {metric.value}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}