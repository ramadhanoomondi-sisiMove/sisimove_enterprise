import { Input } from '@/components/ui';

interface Props {
  readonly value: string;
  readonly onChange: (value: string) => void;
  readonly disabled?: boolean;
}

export function AccountingJournalSearch({
  value,
  onChange,
  disabled = false,
}: Props) {
  return (
    <Input
      value={value}
      onChange={(event) => onChange(event.target.value)}
      placeholder="Search journal ID, status, currency or entry description..."
      aria-label="Search accounting journals"
      disabled={disabled}
      fullWidth
    />
  );
}