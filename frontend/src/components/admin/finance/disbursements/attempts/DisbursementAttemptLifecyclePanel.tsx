import type {
  AdminDisbursementAttempt,
} from '@/features/admin/finance/disbursements/models';

export interface DisbursementAttemptLifecyclePanelProps {
  readonly attempt: AdminDisbursementAttempt;
}

function formatDate(value?: string): string {
  if (!value) {
    return 'Not recorded';
  }

  const date = new Date(value);

  return Number.isNaN(date.getTime())
    ? 'Invalid date'
    : date.toLocaleString();
}

export function DisbursementAttemptLifecyclePanel({
  attempt,
}: DisbursementAttemptLifecyclePanelProps) {
  return (
    <section className="rounded-xl border border-[var(--border)] bg-[var(--background)] p-5">
      <h3 className="text-base font-semibold text-[var(--foreground)]">
        Attempt lifecycle
      </h3>

      <p className="mt-1 text-sm text-[var(--foreground-muted)]">
        Current execution status and recorded lifecycle timestamps.
      </p>

      <dl className="mt-5 space-y-4">
        <div>
          <dt className="text-xs font-medium uppercase tracking-wide text-[var(--foreground-muted)]">
            Status
          </dt>

          <dd className="mt-1">
            <span className="inline-flex rounded-full border border-[var(--border)] px-2.5 py-1 text-xs font-medium text-[var(--foreground-secondary)]">
              {attempt.status}
            </span>
          </dd>
        </div>

        <div>
          <dt className="text-xs font-medium uppercase tracking-wide text-[var(--foreground-muted)]">
            Started at
          </dt>

          <dd className="mt-1 text-sm text-[var(--foreground)]">
            {formatDate(attempt.startedAt)}
          </dd>
        </div>

        <div>
          <dt className="text-xs font-medium uppercase tracking-wide text-[var(--foreground-muted)]">
            Completed at
          </dt>

          <dd className="mt-1 text-sm text-[var(--foreground)]">
            {formatDate(attempt.completedAt)}
          </dd>
        </div>

        <div>
          <dt className="text-xs font-medium uppercase tracking-wide text-[var(--foreground-muted)]">
            Failed at
          </dt>

          <dd className="mt-1 text-sm text-[var(--foreground)]">
            {formatDate(attempt.failedAt)}
          </dd>
        </div>
      </dl>
    </section>
  );
}