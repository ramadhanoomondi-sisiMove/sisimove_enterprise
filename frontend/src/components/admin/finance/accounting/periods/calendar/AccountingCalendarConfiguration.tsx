import type { AdminAccountingCalendar } from '@/features/admin/finance/accounting/models';

const MONTH_NAMES = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
] as const;

export interface AccountingCalendarConfigurationProps {
  readonly calendar: AdminAccountingCalendar;
}

export function AccountingCalendarConfiguration({
  calendar,
}: AccountingCalendarConfigurationProps) {
  const fiscalYearStartMonth =
    MONTH_NAMES[calendar.fiscalYearStartMonth - 1] ??
    `Month ${calendar.fiscalYearStartMonth}`;

  return (
    <section className="space-y-4 rounded-lg border p-5">
      <h3 className="font-semibold">Calendar configuration</h3>

      <div>
        <p className="text-xs text-muted-foreground">Timezone</p>
        <p className="text-sm font-medium">{calendar.timezone}</p>
      </div>

      <div>
        <p className="text-xs text-muted-foreground">
          Fiscal year starts
        </p>
        <p className="text-sm font-medium">{fiscalYearStartMonth}</p>
      </div>

      <div>
        <p className="text-xs text-muted-foreground">Period frequency</p>
        <p className="text-sm font-medium">{calendar.frequency}</p>
      </div>
    </section>
  );
}