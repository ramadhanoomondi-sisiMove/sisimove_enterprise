import { Input } from '@/components/ui';

export interface AccountingPeriodSearchProps {
  readonly value: string;
  readonly onChange: (value: string) => void;
}

export function AccountingPeriodSearch({
  value,
  onChange,
}: AccountingPeriodSearchProps) {
  return (
    <Input
      value={value}
      onChange={(event) => onChange(event.target.value)}
      placeholder="Search periods..."
      aria-label="Search accounting periods"
    />
  );
}