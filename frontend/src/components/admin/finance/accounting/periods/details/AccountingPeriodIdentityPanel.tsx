import { AccountingPublicId, AccountingPeriodStatusBadge } from '../../shared';

import type { AdminAccountingPeriod } from '@/features/admin/finance/accounting/models';

export interface AccountingPeriodIdentityPanelProps {
  readonly period: AdminAccountingPeriod;
}

export function AccountingPeriodIdentityPanel({
  period,
}: AccountingPeriodIdentityPanelProps) {
  return (
    <section className="space-y-4 rounded-lg border p-5">
      <h3 className="font-semibold">Period identity</h3>

      <div>
        <p className="text-xs text-muted-foreground">Period name</p>
        <p className="font-medium">{period.name}</p>
      </div>

      <div>
        <p className="text-xs text-muted-foreground">Public ID</p>
        <AccountingPublicId publicId={period.publicId} />
      </div>

      <div>
        <p className="text-xs text-muted-foreground">Status</p>
        <AccountingPeriodStatusBadge status={period.status} />
      </div>
    </section>
  );
}