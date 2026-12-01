import { Badge } from '@/components/ui';

import { AccountingDateRange } from '../../shared';

import type { AdminAccountingPeriod } from '@/features/admin/finance/accounting/models';

export interface AccountingPeriodTimelineItemProps {
  readonly period: AdminAccountingPeriod;
}

export function AccountingPeriodTimelineItem({
  period,
}: AccountingPeriodTimelineItemProps) {
  return (
    <article className="relative rounded-lg border p-4">
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
        <div className="space-y-1">
          <h4 className="font-medium">{period.name}</h4>

          <AccountingDateRange
            from={period.startsAt}
            to={period.endsAt}
          />
        </div>

                <Badge variant={period.isOpen ? 'success' : 'default'}>
            {period.status}
            </Badge>
      </div>
    </article>
  );
}