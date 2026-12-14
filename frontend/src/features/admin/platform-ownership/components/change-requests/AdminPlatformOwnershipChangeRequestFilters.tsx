
'use client';

import { Button, Card } from '@/components/ui';

import { AdminPlatformOwnershipChangeRequestStatus } from '../../models';

import { AdminPlatformOwnershipChangeRequestSearch } from './AdminPlatformOwnershipChangeRequestSearch';

export type AdminPlatformOwnershipChangeRequestStatusFilter =
  | AdminPlatformOwnershipChangeRequestStatus
  | 'ALL';

export interface AdminPlatformOwnershipChangeRequestFiltersProps {
  search: string;
  status: AdminPlatformOwnershipChangeRequestStatusFilter;
  fromDate: string;
  toDate: string;
  onSearchChange: (value: string) => void;
  onStatusChange: (
    value: AdminPlatformOwnershipChangeRequestStatusFilter,
  ) => void;
  onFromDateChange: (value: string) => void;
  onToDateChange: (value: string) => void;
  onReset: () => void;
  className?: string;
}

const fieldClassName = [
  'min-h-10 w-full rounded-[var(--radius-md)] border',
  'border-[var(--border)] bg-[var(--surface)] px-3',
  'text-sm text-[var(--foreground)] outline-none',
  'focus:border-[var(--brand)] focus:ring-2 focus:ring-[var(--brand)]/10',
].join(' ');

export function AdminPlatformOwnershipChangeRequestFilters({
  search,
  status,
  fromDate,
  toDate,
  onSearchChange,
  onStatusChange,
  onFromDateChange,
  onToDateChange,
  onReset,
  className,
}: AdminPlatformOwnershipChangeRequestFiltersProps) {
  const hasFilters =
    Boolean(search.trim()) ||
    status !== 'ALL' ||
    Boolean(fromDate) ||
    Boolean(toDate);

  return (
    <Card
      padding="md"
      className={['min-w-0', className].filter(Boolean).join(' ')}
    >
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4">
        <div className="min-w-0 xl:col-span-2">
          <label className="mb-1.5 block text-xs font-medium text-[var(--foreground-secondary)]">
            Search
          </label>

          <AdminPlatformOwnershipChangeRequestSearch
            value={search}
            onChange={onSearchChange}
          />
        </div>

        <div>
          <label
            htmlFor="ownership-request-status-filter"
            className="mb-1.5 block text-xs font-medium text-[var(--foreground-secondary)]"
          >
            Status
          </label>

          <select
            id="ownership-request-status-filter"
            value={status}
            onChange={(event) =>
              onStatusChange(
                event.target.value as AdminPlatformOwnershipChangeRequestStatusFilter,
              )
            }
            className={fieldClassName}
          >
            <option value="ALL">All statuses</option>

            {Object.values(AdminPlatformOwnershipChangeRequestStatus).map(
              (value) => (
                <option key={value} value={value}>
                  {value.charAt(0) + value.slice(1).toLowerCase()}
                </option>
              ),
            )}
          </select>
        </div>

        <div>
          <label
            htmlFor="ownership-request-from-date"
            className="mb-1.5 block text-xs font-medium text-[var(--foreground-secondary)]"
          >
            From date
          </label>

          <input
            id="ownership-request-from-date"
            type="date"
            value={fromDate}
            max={toDate || undefined}
            onChange={(event) => onFromDateChange(event.target.value)}
            className={fieldClassName}
          />
        </div>

        <div>
          <label
            htmlFor="ownership-request-to-date"
            className="mb-1.5 block text-xs font-medium text-[var(--foreground-secondary)]"
          >
            To date
          </label>

          <input
            id="ownership-request-to-date"
            type="date"
            value={toDate}
            min={fromDate || undefined}
            onChange={(event) => onToDateChange(event.target.value)}
            className={fieldClassName}
          />
        </div>
      </div>

      <div className="mt-4 flex justify-end">
        <Button
          variant="ghost"
          size="sm"
          disabled={!hasFilters}
          onClick={onReset}
        >
          Clear filters
        </Button>
      </div>
    </Card>
  );
}
