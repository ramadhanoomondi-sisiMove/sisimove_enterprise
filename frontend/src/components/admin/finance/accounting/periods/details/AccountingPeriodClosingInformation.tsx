import { AccountingDate } from '../../shared';

import type { AdminAccountingPeriod } from '@/features/admin/finance/accounting/models';

export interface AccountingPeriodClosingInformationProps {
  readonly period: AdminAccountingPeriod;
}

export function AccountingPeriodClosingInformation({
  period,
}: AccountingPeriodClosingInformationProps) {
  if (!period.isClosed) return null;

  return (
    <section className="space-y-3 rounded-lg border p-5">
      <h3 className="font-semibold">Closing information</h3>

      {period.closedAt ? (
        <div>
          <p className="text-xs text-muted-foreground">Closed at</p>
          <AccountingDate value={period.closedAt} />
        </div>
      ) : (
        <p className="text-sm text-muted-foreground">
          This period is closed. No closing timestamp was provided.
        </p>
      )}
    </section>
  );
}