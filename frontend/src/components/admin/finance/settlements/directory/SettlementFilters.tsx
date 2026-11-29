
import type { ChangeEvent } from 'react';

import type { AdminSettlementStatus } from '@/features/admin/finance/settlements';

// -----------------------------------------------------------------------------
// sisiMove Admin — Settlement Filters
// -----------------------------------------------------------------------------
//
// Responsibilities:
// - Present status and currency filter controls.
// - Delegate filter changes to the directory.
//
// Architecture:
// - Controlled component.
// - Does not filter records or fetch currency options.
// -----------------------------------------------------------------------------

export interface SettlementFiltersProps {
  readonly status?: AdminSettlementStatus;
  readonly currency?: string;
  readonly currencies: readonly string[];
  readonly onStatusChange: (
    status: AdminSettlementStatus | undefined,
  ) => void;
  readonly onCurrencyChange: (currency: string | undefined) => void;
  readonly className?: string;
}

const STATUS_OPTIONS: readonly {
  readonly value: AdminSettlementStatus;
  readonly label: string;
}[] = [
  { value: 'PENDING', label: 'Pending' },
  { value: 'PROCESSING', label: 'Processing' },
  { value: 'COMPLETED', label: 'Completed' },
  { value: 'FAILED', label: 'Failed' },
  { value: 'CANCELLED', label: 'Cancelled' },
];

const selectClassName = [
  'w-full rounded-[var(--radius-md)] border',
  'border-[var(--border)] bg-[var(--surface)]',
  'px-3 py-2.5 text-sm text-[var(--foreground)]',
  'outline-none focus:border-[var(--brand)]',
  'focus:ring-2 focus:ring-[var(--brand)]/15',
].join(' ');

export function SettlementFilters({
  status,
  currency,
  currencies,
  onStatusChange,
  onCurrencyChange,
  className,
}: SettlementFiltersProps) {
  const handleStatusChange = (
    event: ChangeEvent<HTMLSelectElement>,
  ) => {
    onStatusChange(
      event.target.value
        ? event.target.value as AdminSettlementStatus
        : undefined,
    );
  };

  const handleCurrencyChange = (
    event: ChangeEvent<HTMLSelectElement>,
  ) => {
    onCurrencyChange(event.target.value || undefined);
  };

  return (
    <div
      className={[
        'grid grid-cols-1 gap-3 sm:grid-cols-2',
        className,
      ].filter(Boolean).join(' ')}
    >
      <div>
        <label
          htmlFor="settlement-status-filter"
          className="mb-1.5 block text-xs font-medium text-[var(--foreground-secondary)]"
        >
          Status
        </label>

        <select
          id="settlement-status-filter"
          value={status ?? ''}
          onChange={handleStatusChange}
          className={selectClassName}
        >
          <option value="">All statuses</option>

          {STATUS_OPTIONS.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label
          htmlFor="settlement-currency-filter"
          className="mb-1.5 block text-xs font-medium text-[var(--foreground-secondary)]"
        >
          Currency
        </label>

        <select
          id="settlement-currency-filter"
          value={currency ?? ''}
          onChange={handleCurrencyChange}
          className={selectClassName}
        >
          <option value="">All currencies</option>

          {currencies.map((value) => (
            <option key={value} value={value}>
              {value}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
}
