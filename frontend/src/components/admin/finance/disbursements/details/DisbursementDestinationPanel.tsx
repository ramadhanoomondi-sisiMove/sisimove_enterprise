import type { AdminDisbursement } from '@/features/admin/finance/disbursements/models';

export interface DisbursementDestinationPanelProps {
  readonly disbursement: AdminDisbursement;
}

export function DisbursementDestinationPanel({
  disbursement,
}: DisbursementDestinationPanelProps) {
  return (
    <section className="rounded-xl border border-border bg-card p-5">
      <h2 className="text-base font-semibold text-foreground">
        Destination
      </h2>
      <p className="mt-1 text-sm text-muted-foreground">
        Recipient destination recorded for this disbursement.
      </p>

      <dl className="mt-5 space-y-4">
        <div>
          <dt className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
            Destination type
          </dt>
          <dd className="mt-1 text-sm font-medium text-foreground">
            {disbursement.destination.type}
          </dd>
        </div>

        <div>
          <dt className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
            Destination value
          </dt>
          <dd className="mt-1 break-all text-sm font-medium text-foreground">
            {disbursement.destination.value}
          </dd>
        </div>
      </dl>
    </section>
  );
}