import {
  ADMIN_DISBURSEMENT_DESTINATION_TYPE,
  ADMIN_DISBURSEMENT_STATUS,
  type AdminDisbursementDestinationType,
  type AdminDisbursementStatus,
} from '@/features/admin/finance/disbursements';

import type { AdminDisbursementFilters as DisbursementFiltersModel } from '@/features/admin/finance/disbursements';

interface DisbursementFiltersProps {
  readonly filters: DisbursementFiltersModel;
  readonly onChange: (filters: DisbursementFiltersModel) => void;
  readonly onClear: () => void;
}

const STATUS_OPTIONS: readonly {
  readonly value: AdminDisbursementStatus;
  readonly label: string;
}[] = [
  { value: ADMIN_DISBURSEMENT_STATUS.PENDING, label: 'Pending' },
  { value: ADMIN_DISBURSEMENT_STATUS.PROCESSING, label: 'Processing' },
  { value: ADMIN_DISBURSEMENT_STATUS.COMPLETED, label: 'Completed' },
  { value: ADMIN_DISBURSEMENT_STATUS.FAILED, label: 'Failed' },
  { value: ADMIN_DISBURSEMENT_STATUS.CANCELLED, label: 'Cancelled' },
];

const DESTINATION_OPTIONS: readonly {
  readonly value: AdminDisbursementDestinationType;
  readonly label: string;
}[] = [
  { value: ADMIN_DISBURSEMENT_DESTINATION_TYPE.MOBILE_MONEY, label: 'Mobile money' },
  { value: ADMIN_DISBURSEMENT_DESTINATION_TYPE.BANK_ACCOUNT, label: 'Bank account' },
  { value: ADMIN_DISBURSEMENT_DESTINATION_TYPE.OTHER, label: 'Other' },
];

export function DisbursementFilters({
  filters,
  onChange,
  onClear,
}: DisbursementFiltersProps) {
  const toggleStatus = (status: AdminDisbursementStatus) => {
    const current = filters.statuses ?? [];
    const next = current.includes(status)
      ? current.filter((item) => item !== status)
      : [...current, status];

    onChange({ ...filters, statuses: next });
  };

  const toggleDestination = (
    destinationType: AdminDisbursementDestinationType,
  ) => {
    const current = filters.destinationTypes ?? [];
    const next = current.includes(destinationType)
      ? current.filter((item) => item !== destinationType)
      : [...current, destinationType];

    onChange({ ...filters, destinationTypes: next });
  };

  return (
    <div className="grid grid-cols-1 gap-4 rounded-lg border bg-card p-4 md:grid-cols-2 xl:grid-cols-4">
      <fieldset className="space-y-2">
        <legend className="text-sm font-medium">Status</legend>

        <div className="flex flex-wrap gap-x-4 gap-y-2">
          {STATUS_OPTIONS.map((option) => (
            <label
              key={option.value}
              className="flex items-center gap-2 text-sm text-muted-foreground"
            >
              <input
                type="checkbox"
                checked={(filters.statuses ?? []).includes(option.value)}
                onChange={() => toggleStatus(option.value)}
                className="h-4 w-4 rounded border-input"
              />
              {option.label}
            </label>
          ))}
        </div>
      </fieldset>

      <fieldset className="space-y-2">
        <legend className="text-sm font-medium">Destination type</legend>

        <div className="flex flex-wrap gap-x-4 gap-y-2">
          {DESTINATION_OPTIONS.map((option) => (
            <label
              key={option.value}
              className="flex items-center gap-2 text-sm text-muted-foreground"
            >
              <input
                type="checkbox"
                checked={(filters.destinationTypes ?? []).includes(option.value)}
                onChange={() => toggleDestination(option.value)}
                className="h-4 w-4 rounded border-input"
              />
              {option.label}
            </label>
          ))}
        </div>

        <p className="text-xs text-muted-foreground">
          Applies to the current page only.
        </p>
      </fieldset>

      <div className="space-y-2">
        <label
          htmlFor="disbursement-requested-from"
          className="block text-sm font-medium"
        >
          Requested from
        </label>
        <input
          id="disbursement-requested-from"
          type="date"
          value={filters.requestedFrom ?? ''}
          onChange={(event) =>
            onChange({
              ...filters,
              requestedFrom: event.target.value || undefined,
            })
          }
          className="h-9 w-full rounded-md border border-input bg-background px-3 text-sm"
        />
      </div>

      <div className="space-y-2">
        <label
          htmlFor="disbursement-requested-to"
          className="block text-sm font-medium"
        >
          Requested to
        </label>
        <input
          id="disbursement-requested-to"
          type="date"
          min={filters.requestedFrom}
          value={filters.requestedTo ?? ''}
          onChange={(event) =>
            onChange({
              ...filters,
              requestedTo: event.target.value || undefined,
            })
          }
          className="h-9 w-full rounded-md border border-input bg-background px-3 text-sm"
        />
      </div>

      <div className="flex items-end md:col-span-2 xl:col-span-4">
        <button
          type="button"
          onClick={onClear}
          className="text-sm font-medium text-muted-foreground underline-offset-4 hover:text-foreground hover:underline"
        >
          Clear all filters
        </button>
      </div>
    </div>
  );
}