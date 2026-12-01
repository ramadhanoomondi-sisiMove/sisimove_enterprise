import type { AdminAccountingPeriod } from '@/features/admin/finance/accounting/models';

import { AccountingEmptyState } from '../../shared';
import { AccountingPeriodTimelineItem } from './AccountingPeriodTimelineItem';

export interface AccountingPeriodTimelineProps {
  readonly periods: readonly AdminAccountingPeriod[];
}

export function AccountingPeriodTimeline({
  periods,
}: AccountingPeriodTimelineProps) {
  if (periods.length === 0) {
    return (
      <AccountingEmptyState
        title="No periods available"
        description="There are no accounting periods to display on the calendar timeline."
      />
    );
  }

  return (
    <section className="space-y-4">
      <div>
        <h3 className="font-semibold">Period timeline</h3>
        <p className="text-sm text-muted-foreground">
          Accounting periods supplied by the calendar query.
        </p>
      </div>

      <div className="space-y-3">
        {periods.map((period) => (
          <AccountingPeriodTimelineItem
            key={period.publicId}
            period={period}
          />
        ))}
      </div>
    </section>
  );
}