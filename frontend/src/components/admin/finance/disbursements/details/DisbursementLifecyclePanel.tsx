import type { AdminDisbursement } from '@/features/admin/finance/disbursements/models';

export interface DisbursementLifecyclePanelProps {
  readonly disbursement: AdminDisbursement;
}

export function DisbursementLifecyclePanel({
  disbursement,
}: DisbursementLifecyclePanelProps) {
  return (
    <section className="rounded-xl border border-border bg-card p-5">
      <h2 className="text-base font-semibold text-foreground">
        Lifecycle
      </h2>
      <p className="mt-1 text-sm text-muted-foreground">
        Recorded request and execution state.
      </p>

      <dl className="mt-5 space-y-4">
        <div>
          <dt className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
            Current status
          </dt>
          <dd className="mt-1 text-sm font-medium text-foreground">
            {disbursement.status}
          </dd>
        </div>

        <div>
          <dt className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
            Requested at
          </dt>
          <dd className="mt-1 text-sm font-medium text-foreground">
            {new Date(disbursement.requestedAt).toLocaleString()}
          </dd>
        </div>

        <div>
          <dt className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
            Recorded attempts
          </dt>
          <dd className="mt-1 text-sm font-medium text-foreground">
            {disbursement.attempts.length}
          </dd>
        </div>
      </dl>
    </section>
  );
}