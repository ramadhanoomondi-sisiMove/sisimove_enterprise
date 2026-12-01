import { AccountingDate } from '../../shared';

import type { AdminAccountingPeriod } from '@/features/admin/finance/accounting/models';

export interface AccountingPeriodAuditInformationProps {
  readonly period: AdminAccountingPeriod;
}

export function AccountingPeriodAuditInformation({
  period,
}: AccountingPeriodAuditInformationProps) {
  return (
    <section className="space-y-4 rounded-lg border p-5">
      <h3 className="font-semibold">Audit information</h3>

      <div>
        <p className="text-xs text-muted-foreground">Created at</p>
        <AccountingDate value={period.createdAt} />
      </div>

      <div>
        <p className="text-xs text-muted-foreground">Last updated</p>
        <AccountingDate value={period.updatedAt} />
      </div>
    </section>
  );
}