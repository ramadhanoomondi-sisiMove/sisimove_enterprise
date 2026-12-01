import { Input, Select } from '@/components/ui';

interface Props {
  readonly status: string;
  readonly from: string;
  readonly to: string;
  readonly onStatusChange: (value: string) => void;
  readonly onFromChange: (value: string) => void;
  readonly onToChange: (value: string) => void;
  readonly disabled?: boolean;
}

const STATUS_OPTIONS = [
  { value: '', label: 'All statuses' },
  { value: 'DRAFT', label: 'Draft' },
  { value: 'POSTED', label: 'Posted' },
  { value: 'REVERSED', label: 'Reversed' },
];

export function AccountingJournalFilters({
  status,
  from,
  to,
  onStatusChange,
  onFromChange,
  onToChange,
  disabled = false,
}: Props) {
  return (
    <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
      <Select
        label="Status"
        value={status}
        onChange={(event) => onStatusChange(event.target.value)}
        options={STATUS_OPTIONS}
        disabled={disabled}
      />

      <Input
        type="date"
        label="Created from"
        value={from}
        onChange={(event) => onFromChange(event.target.value)}
        disabled={disabled}
      />

      <Input
        type="date"
        label="Created to"
        value={to}
        onChange={(event) => onToChange(event.target.value)}
        disabled={disabled}
      />
    </div>
  );
}