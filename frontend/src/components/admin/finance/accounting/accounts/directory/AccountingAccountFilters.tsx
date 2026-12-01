import { Select } from '@/components/ui';

export interface AccountingAccountFilterOption {
  readonly value: string;
  readonly label: string;
}

export interface AccountingAccountFiltersProps {
  readonly type: string;
  readonly status: string;
  readonly rootAccountsOnly: boolean;
  readonly postingAccountsOnly: boolean;
  readonly typeOptions: readonly AccountingAccountFilterOption[];
  readonly statusOptions: readonly AccountingAccountFilterOption[];
  readonly onTypeChange: (value: string) => void;
  readonly onStatusChange: (value: string) => void;
  readonly onRootAccountsOnlyChange: (value: boolean) => void;
  readonly onPostingAccountsOnlyChange: (value: boolean) => void;
  readonly disabled?: boolean;
}

export function AccountingAccountFilters({
  type,
  status,
  rootAccountsOnly,
  postingAccountsOnly,
  typeOptions,
  statusOptions,
  onTypeChange,
  onStatusChange,
  onRootAccountsOnlyChange,
  onPostingAccountsOnlyChange,
  disabled = false,
}: AccountingAccountFiltersProps) {
  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <Select
          label="Account type"
          value={type}
          onChange={(event) => onTypeChange(event.target.value)}
          options={[
            { value: '', label: 'All account types' },
            ...typeOptions,
          ]}
          disabled={disabled}
        />

        <Select
          label="Account status"
          value={status}
          onChange={(event) => onStatusChange(event.target.value)}
          options={[
            { value: '', label: 'All account statuses' },
            ...statusOptions,
          ]}
          disabled={disabled}
        />
      </div>

      <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
        <label className="inline-flex items-center gap-2 text-sm text-[var(--foreground)]">
          <input
            type="checkbox"
            checked={rootAccountsOnly}
            onChange={(event) =>
              onRootAccountsOnlyChange(event.target.checked)
            }
            disabled={disabled}
            className="h-4 w-4 accent-[var(--brand)]"
          />
          Root accounts only
        </label>

        <label className="inline-flex items-center gap-2 text-sm text-[var(--foreground)]">
          <input
            type="checkbox"
            checked={postingAccountsOnly}
            onChange={(event) =>
              onPostingAccountsOnlyChange(event.target.checked)
            }
            disabled={disabled}
            className="h-4 w-4 accent-[var(--brand)]"
          />
          Posting accounts only
        </label>
      </div>
    </div>
  );
}