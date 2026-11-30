import type {
  AdminDisbursementAttempt,
} from '@/features/admin/finance/disbursements/models';

export interface DisbursementAttemptProviderPanelProps {
  readonly attempt: AdminDisbursementAttempt;
}

export function DisbursementAttemptProviderPanel({
  attempt,
}: DisbursementAttemptProviderPanelProps) {
  const formattedAmount = new Intl.NumberFormat(undefined, {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(attempt.amount);

  return (
    <section className="rounded-xl border border-[var(--border)] bg-[var(--background)] p-5">
      <div>
        <h3 className="text-base font-semibold text-[var(--foreground)]">
          Provider execution
        </h3>

        <p className="mt-1 text-sm text-[var(--foreground-muted)]">
          Provider and execution amount recorded for this attempt.
        </p>
      </div>

      <dl className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <dt className="text-xs font-medium uppercase tracking-wide text-[var(--foreground-muted)]">
            Attempt public ID
          </dt>

          <dd className="mt-1 break-all font-mono text-sm text-[var(--foreground)]">
            {attempt.publicId}
          </dd>
        </div>

        <div>
          <dt className="text-xs font-medium uppercase tracking-wide text-[var(--foreground-muted)]">
            Provider
          </dt>

          <dd className="mt-1 text-sm font-medium text-[var(--foreground)]">
            {attempt.provider}
          </dd>
        </div>

        <div>
          <dt className="text-xs font-medium uppercase tracking-wide text-[var(--foreground-muted)]">
            Provider reference
          </dt>

          <dd className="mt-1 break-all text-sm text-[var(--foreground)]">
            {attempt.providerReference ?? 'Not provided'}
          </dd>
        </div>

        <div>
          <dt className="text-xs font-medium uppercase tracking-wide text-[var(--foreground-muted)]">
            Attempt amount
          </dt>

          <dd className="mt-1 text-sm font-semibold tabular-nums text-[var(--foreground)]">
            {attempt.currency} {formattedAmount}
          </dd>
        </div>
      </dl>
    </section>
  );
}