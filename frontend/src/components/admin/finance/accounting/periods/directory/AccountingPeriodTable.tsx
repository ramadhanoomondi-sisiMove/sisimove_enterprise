import type { AdminAccountingPeriod } from '@/features/admin/finance/accounting/models';

import { AccountingEmptyState } from '../../shared';
import { AccountingPeriodTableRow } from './AccountingPeriodTableRow';

export interface AccountingPeriodTableProps {
  readonly periods: readonly AdminAccountingPeriod[];
}

export function AccountingPeriodTable({
  periods,
}: AccountingPeriodTableProps) {
  if (periods.length === 0) {
    return (
      <AccountingEmptyState
        title="No accounting periods found"
        description="Try changing your search or filters, or create a new accounting period."
      />
    );
  }

  return (
    <div className="overflow-x-auto rounded-lg border">
      <table className="w-full min-w-[680px] text-left">
        <thead className="bg-muted/40">
          <tr className="border-b text-xs font-medium uppercase tracking-wide text-muted-foreground">
            <th className="px-4 py-3">Period</th>
            <th className="px-4 py-3">Start date</th>
            <th className="px-4 py-3">End date</th>
            <th className="px-4 py-3">Status</th>
          </tr>
        </thead>

        <tbody>
          {periods.map((period) => (
            <AccountingPeriodTableRow
              key={period.publicId}
              period={period}
            />
          ))}
        </tbody>
      </table>
    </div>
  );
}