import type { AdminDisbursement } from '@/features/admin/finance/disbursements/models';

export interface DisbursementAmountPanelProps {
  readonly disbursement: AdminDisbursement;
}

export function DisbursementAmountPanel({
  disbursement,
}: DisbursementAmountPanelProps) {
  const formattedAmount = new Intl.NumberFormat(undefined, {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(disbursement.amount);

  return (
    <section className="rounded-xl border border-border bg-card p-5">
      <h2 className="text-base font-semibold text-foreground">
        Disbursement amount
      </h2>
      <p className="mt-1 text-sm text-muted-foreground">
        Amount and currency recorded for the disbursement.
      </p>

      <div className="mt-5">
        <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
          Amount
        </p>
        <p className="mt-2 text-2xl font-semibold tabular-nums text-foreground">
          {disbursement.currency} {formattedAmount}
        </p>
      </div>
    </section>
  );
}