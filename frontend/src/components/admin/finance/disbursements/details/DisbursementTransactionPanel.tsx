import type { AdminDisbursement } from '@/features/admin/finance/disbursements/models';

export interface DisbursementTransactionPanelProps {
  readonly disbursement: AdminDisbursement;
}

export function DisbursementTransactionPanel({
  disbursement,
}: DisbursementTransactionPanelProps) {
  return (
    <section className="rounded-xl border border-border bg-card p-5">
      <h2 className="text-base font-semibold text-foreground">
        Transaction
      </h2>
      <p className="mt-1 text-sm text-muted-foreground">
        Transaction record linked to this disbursement.
      </p>

      <dl className="mt-5">
        <div>
          <dt className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
            Transaction public ID
          </dt>
          <dd className="mt-1 break-all text-sm font-medium text-foreground">
            {disbursement.transactionPublicId ?? 'No transaction linked'}
          </dd>
        </div>
      </dl>
    </section>
  );
}