import type { AdminDisbursement } from '@/features/admin/finance/disbursements/models';

export interface DisbursementAuditInformationProps {
  readonly disbursement: AdminDisbursement;
}

export function DisbursementAuditInformation({
  disbursement,
}: DisbursementAuditInformationProps) {
  return (
    <section className="rounded-xl border border-border bg-card p-5">
      <h2 className="text-base font-semibold text-foreground">
        Audit information
      </h2>
      <p className="mt-1 text-sm text-muted-foreground">
        Record creation and last-update timestamps.
      </p>

      <dl className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <dt className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
            Created at
          </dt>
          <dd className="mt-1 text-sm font-medium text-foreground">
            {new Date(disbursement.createdAt).toLocaleString()}
          </dd>
        </div>

        <div>
          <dt className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
            Last updated at
          </dt>
          <dd className="mt-1 text-sm font-medium text-foreground">
            {new Date(disbursement.updatedAt).toLocaleString()}
          </dd>
        </div>
      </dl>
    </section>
  );
}