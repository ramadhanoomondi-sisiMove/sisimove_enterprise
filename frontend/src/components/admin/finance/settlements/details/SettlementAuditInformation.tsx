
import type {
  AdminSettlement,
} from '@/features/admin/finance/settlements';

import {
  SettlementDate,
  SettlementPublicId,
} from '../shared';

// -----------------------------------------------------------------------------
// sisiMove Admin — Settlement Audit Information
// -----------------------------------------------------------------------------
//
// Responsibilities:
// - Display settlement creation and update information.
// - Provide the settlement public identifier for audit reference.
//
// Architecture:
// - Presentation only.
// - Displays timestamps supplied by the backend.
// - Does not invent actor information or audit events.
// -----------------------------------------------------------------------------

export interface SettlementAuditInformationProps {
  readonly settlement: AdminSettlement;
  readonly className?: string;
}

export function SettlementAuditInformation({
  settlement,
  className,
}: SettlementAuditInformationProps) {
  return (
    <section
      aria-labelledby="settlement-audit-heading"
      className={[
        'space-y-4 rounded-[var(--radius-lg)]',
        'border border-[var(--border)] bg-[var(--surface)] p-5',
        className,
      ].filter(Boolean).join(' ')}
    >
      <div>
        <h2
          id="settlement-audit-heading"
          className="text-base font-semibold text-foreground"
        >
          Audit Information
        </h2>

        <p className="mt-1 text-sm text-[var(--foreground-muted)]">
          Recorded settlement identification and timestamps.
        </p>
      </div>

      <dl className="space-y-4">

        <div className="space-y-1">
          <dt className="text-xs font-medium uppercase tracking-wide text-[var(--foreground-muted)]">
            Settlement reference
          </dt>

          <dd>
            <SettlementPublicId
              value={settlement.publicId}
            />
          </dd>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3">
          <dt className="text-sm text-[var(--foreground-muted)]">
            Created
          </dt>

          <dd className="text-sm font-medium text-foreground">
            <SettlementDate
              value={settlement.createdAt}
              includeTime
            />
          </dd>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3">
          <dt className="text-sm text-[var(--foreground-muted)]">
            Last updated
          </dt>

          <dd className="text-sm font-medium text-foreground">
            <SettlementDate
              value={settlement.updatedAt}
              includeTime
            />
          </dd>
        </div>

      </dl>
    </section>
  );
}
