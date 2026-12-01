import { Input } from '@/components/ui';

export interface AccountingAccountSearchProps {
  readonly value: string;
  readonly onChange: (value: string) => void;
  readonly disabled?: boolean;
}

export function AccountingAccountSearch({
  value,
  onChange,
  disabled = false,
}: AccountingAccountSearchProps) {
  return (
    <div className="w-full sm:max-w-sm">
      <Input
        label="Search accounts"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder="Search by account code or name"
        disabled={disabled}
        aria-label="Search accounts by code or name"
      />
    </div>
  );
}