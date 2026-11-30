import type { AdminDisbursement } from '@/features/admin/finance/disbursements/models';

export interface DisbursementReferencePanelProps {
  readonly disbursement: AdminDisbursement;
}

export function DisbursementReferencePanel({
  disbursement,
}: DisbursementReferencePanelProps) {
  const hasReference =
    Boolean(disbursement.referenceType) ||
    Boolean(disbursement.referencePublicId);

  return (
    <section className="rounded-xl border border-border bg-card p-5">
      <h2 className="text-base font-semibold text-foreground">
        Reference
      </h2>
      <p className="mt-1 text-sm text-muted-foreground">
        Business reference associated with this disbursement.
      </p>

      {hasReference ? (
        <dl className="mt-5 space-y-4">
          <div>
            <dt className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
              Reference type
            </dt>
            <dd className="mt-1 text-sm font-medium text-foreground">
              {disbursement.referenceType ?? 'Not provided'}
            </dd>
          </div>

          <div>
            <dt className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
              Reference public ID
            </dt>
            <dd className="mt-1 break-all text-sm font-medium text-foreground">
              {disbursement.referencePublicId ?? 'Not provided'}
            </dd>
          </div>
        </dl>
      ) : (
        <p className="mt-5 text-sm text-muted-foreground">
          No business reference is associated with this disbursement.
        </p>
      )}
    </section>
  );
}