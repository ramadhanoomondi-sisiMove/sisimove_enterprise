import type { AdminDisbursement } from '@/features/admin/finance/disbursements/models';

export interface DisbursementIdentityPanelProps {
  readonly disbursement: AdminDisbursement;
}

function DetailValue({ value }: { readonly value: string }) {
  return (
    <p className="break-all text-sm font-medium text-foreground">
      {value}
    </p>
  );
}

export function DisbursementIdentityPanel({
  disbursement,
}: DisbursementIdentityPanelProps) {
  return (
    <section className="rounded-xl border border-border bg-card p-5">
      <div className="mb-5 flex flex-wrap items-start justify-between gap-3">
        <div>
          <h2 className="text-base font-semibold text-foreground">
            Disbursement identity
          </h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Primary identity and current status.
          </p>
        </div>

        <span className="inline-flex rounded-full border border-border px-3 py-1 text-xs font-semibold text-foreground">
          {disbursement.status}
        </span>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="space-y-1">
          <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
            Public ID
          </p>
          <DetailValue value={disbursement.publicId} />
        </div>

        <div className="space-y-1">
          <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
            Disbursement status
          </p>
          <DetailValue value={disbursement.status} />
        </div>

        <div className="space-y-1">
          <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
            Requested at
          </p>
          <DetailValue
            value={new Date(disbursement.requestedAt).toLocaleString()}
          />
        </div>

        <div className="space-y-1">
          <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
            Execution attempts
          </p>
          <DetailValue value={String(disbursement.attempts.length)} />
        </div>
      </div>
    </section>
  );
}