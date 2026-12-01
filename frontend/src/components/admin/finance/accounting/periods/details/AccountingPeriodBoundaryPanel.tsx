import { AccountingDate } from '../../shared';

import type { AdminAccountingPeriod } from '@/features/admin/finance/accounting/models';

export interface AccountingPeriodBoundaryPanelProps {
  readonly period: AdminAccountingPeriod;
}

export function AccountingPeriodBoundaryPanel({
  period,
}: AccountingPeriodBoundaryPanelProps) {
  return (
    <section className="space-y-4 rounded-lg border p-5">
      <h3 className="font-semibold">Period boundaries</h3>

      <div>
        <p className="text-xs text-muted-foreground">Starts at</p>
        <AccountingDate value={period.startsAt} />
      </div>

      <div>
        <p className="text-xs text-muted-foreground">Ends at</p>
        <AccountingDate value={period.endsAt} />
      </div>
    </section>
  );
}