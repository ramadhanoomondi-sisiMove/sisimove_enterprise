import type { AdminDisbursement } from '@/features/admin/finance/disbursements/models';

export interface DisbursementSourceAccountPanelProps {
  readonly disbursement: AdminDisbursement;
}

export function DisbursementSourceAccountPanel({
  disbursement,
}: DisbursementSourceAccountPanelProps) {
  return (
    <section className="rounded-xl border border-border bg-card p-5">
      <h2 className="text-base font-semibold text-foreground">
        Source account
      </h2>
      <p className="mt-1 text-sm text-muted-foreground">
        Financial account from which the disbursement originates.
      </p>

      <dl className="mt-5 space-y-4">
        <div>
          <dt className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
            Source account public ID
          </dt>
          <dd className="mt-1 break-all text-sm font-medium text-foreground">
            {disbursement.sourceAccountPublicId}
          </dd>
        </div>

        <div>
          <dt className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
            Withdrawal public ID
          </dt>
          <dd className="mt-1 break-all text-sm font-medium text-foreground">
            {disbursement.withdrawalPublicId ?? 'Not associated'}
          </dd>
        </div>
      </dl>
    </section>
  );
}