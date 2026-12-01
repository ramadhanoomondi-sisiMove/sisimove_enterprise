import { Badge } from '@/components/ui';

import type { AdminAccountingCalendar } from '@/features/admin/finance/accounting/models';

export interface AccountingCalendarInformationProps {
  readonly calendar: AdminAccountingCalendar;
}

export function AccountingCalendarInformation({
  calendar,
}: AccountingCalendarInformationProps) {
  return (
    <section className="space-y-4 rounded-lg border p-5">
      <div className="flex items-center justify-between gap-3">
        <h3 className="font-semibold">Accounting calendar</h3>

            <Badge variant={calendar.status === 'ACTIVE' ? 'success' : 'default'}>
        {calendar.status}
        </Badge>
      </div>

      <div>
        <p className="text-xs text-muted-foreground">Calendar</p>
        <p className="font-medium">{calendar.name}</p>
      </div>

      <div>
        <p className="text-xs text-muted-foreground">Calendar code</p>
        <p className="font-mono text-sm">{calendar.code}</p>
      </div>

      <div>
        <p className="text-xs text-muted-foreground">Frequency</p>
        <p className="text-sm">{calendar.frequency}</p>
      </div>
    </section>
  );
}