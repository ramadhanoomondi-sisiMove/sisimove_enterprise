import type {
  AdminDisbursementAttempt,
} from '@/features/admin/finance/disbursements/models';

export interface DisbursementAttemptFailurePanelProps {
  readonly attempt: AdminDisbursementAttempt;
}

export function DisbursementAttemptFailurePanel({
  attempt,
}: DisbursementAttemptFailurePanelProps) {
  const hasFailureInformation = Boolean(
    attempt.failureCode || attempt.failureMessage,
  );

  if (!hasFailureInformation) {
    return null;
  }

  return (
    <section className="rounded-xl border border-destructive/30 bg-destructive/5 p-5">
      <div>
        <h3 className="text-base font-semibold text-destructive">
          Failure information
        </h3>

        <p className="mt-1 text-sm text-[var(--foreground-muted)]">
          Failure details recorded by the provider or backend.
        </p>
      </div>

      <dl className="mt-5 space-y-4">
        {attempt.failureCode ? (
          <div>
            <dt className="text-xs font-medium uppercase tracking-wide text-[var(--foreground-muted)]">
              Failure code
            </dt>

            <dd className="mt-1 break-all font-mono text-sm font-medium text-[var(--foreground)]">
              {attempt.failureCode}
            </dd>
          </div>
        ) : null}

        {attempt.failureMessage ? (
          <div>
            <dt className="text-xs font-medium uppercase tracking-wide text-[var(--foreground-muted)]">
              Failure message
            </dt>

            <dd className="mt-1 whitespace-pre-wrap text-sm leading-6 text-[var(--foreground)]">
              {attempt.failureMessage}
            </dd>
          </div>
        ) : null}
      </dl>
    </section>
  );
}