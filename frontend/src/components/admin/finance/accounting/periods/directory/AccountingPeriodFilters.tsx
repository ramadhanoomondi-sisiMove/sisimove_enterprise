import { Select } from '@/components/ui';

export type AccountingPeriodStatusFilter = 'ALL' | 'OPEN' | 'CLOSED';

export interface AccountingPeriodFiltersProps {
  readonly status: AccountingPeriodStatusFilter;
  readonly startsAtOrAfter: string;
  readonly endsAtOrBefore: string;
  readonly onStatusChange: (value: AccountingPeriodStatusFilter) => void;
  readonly onStartsAtOrAfterChange: (value: string) => void;
  readonly onEndsAtOrBeforeChange: (value: string) => void;
}

export function AccountingPeriodFilters({
  status,
  startsAtOrAfter,
  endsAtOrBefore,
  onStatusChange,
  onStartsAtOrAfterChange,
  onEndsAtOrBeforeChange,
}: AccountingPeriodFiltersProps) {
  return (
    <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
      <Select
        value={status}
        onChange={(value) =>
          onStatusChange(value as unknown as AccountingPeriodStatusFilter)
        }
        options={[
          { value: 'ALL', label: 'All statuses' },
          { value: 'OPEN', label: 'Open' },
          { value: 'CLOSED', label: 'Closed' },
        ]}
        aria-label="Filter by period status"
      />

      <InputDateFilter
        label="Starts on or after"
        value={startsAtOrAfter}
        onChange={onStartsAtOrAfterChange}
      />

      <InputDateFilter
        label="Ends on or before"
        value={endsAtOrBefore}
        onChange={onEndsAtOrBeforeChange}
      />
    </div>
  );
}

interface InputDateFilterProps {
  readonly label: string;
  readonly value: string;
  readonly onChange: (value: string) => void;
}

function InputDateFilter({
  label,
  value,
  onChange,
}: InputDateFilterProps) {
  return (
    <label className="flex flex-col gap-1.5 text-sm">
      <span className="text-muted-foreground">{label}</span>
      <input
        type="date"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="h-10 w-full rounded-md border border-input bg-background px-3 text-sm"
      />
    </label>
  );
}