
'use client';

import { Search, X } from 'lucide-react';

import { Button, Card } from '@/components/ui';

import { AdminPlatformOwnershipAuditEventType } from '../../models';

export type AdminPlatformOwnershipAuditEventTypeFilter =
  | AdminPlatformOwnershipAuditEventType
  | 'ALL';

export interface AdminPlatformOwnershipAuditEventFiltersProps {
  search: string;
  type: AdminPlatformOwnershipAuditEventTypeFilter;
  fromDate: string;
  toDate: string;
  onSearchChange: (value: string) => void;
  onTypeChange: (value: AdminPlatformOwnershipAuditEventTypeFilter) => void;
  onFromDateChange: (value: string) => void;
  onToDateChange: (value: string) => void;
  onReset: () => void;
  className?: string;
}

const eventTypes = Object.values(AdminPlatformOwnershipAuditEventType);

const fieldClassName = [
  'min-h-10',
  'w-full',
  'rounded-[var(--radius-md)]',
  'border',
  'border-[var(--border)]',
  'bg-[var(--surface)]',
  'px-3',
  'text-sm',
  'text-[var(--foreground)]',
  'outline-none',
  'focus:border-[var(--brand)]',
  'focus:ring-2',
  'focus:ring-[var(--brand)]/10',
].join(' ');

export function AdminPlatformOwnershipAuditEventFilters({
  search,
  type,
  fromDate,
  toDate,
  onSearchChange,
  onTypeChange,
  onFromDateChange,
  onToDateChange,
  onReset,
  className,
}: AdminPlatformOwnershipAuditEventFiltersProps) {
  const hasActiveFilters =
    search.trim().length > 0 ||
    type !== 'ALL' ||
    Boolean(fromDate) ||
    Boolean(toDate);

  return (
    <Card
      padding="md"
      className={['min-w-0', className].filter(Boolean).join(' ')}
    >
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4">
        <div className="min-w-0 xl:col-span-2">
          <label
            htmlFor="ownership-audit-search"
            className="mb-1.5 block text-xs font-medium text-[var(--foreground-secondary)]"
          >
            Search audit events
          </label>

          <div className="relative">
            <Search
              aria-hidden="true"
              className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--foreground-muted)]"
            />

            <input
              id="ownership-audit-search"
              type="search"
              value={search}
              onChange={(event) => onSearchChange(event.target.value)}
              placeholder="Search reason, actor, or event ID"
              className={`${fieldClassName} pl-9`}
            />
          </div>
        </div>

        <div className="min-w-0">
          <label
            htmlFor="ownership-audit-type"
            className="mb-1.5 block text-xs font-medium text-[var(--foreground-secondary)]"
          >
            Event type
          </label>

          <select
            id="ownership-audit-type"
            value={type}
            onChange={(event) =>
              onTypeChange(
                event.target.value as AdminPlatformOwnershipAuditEventTypeFilter,
              )
            }
            className={fieldClassName}
          >
            <option value="ALL">All event types</option>

            {eventTypes.map((eventType) => (
              <option key={eventType} value={eventType}>
                {eventType.replaceAll('_', ' ').toLowerCase()}
              </option>
            ))}
          </select>
        </div>

        <div className="min-w-0">
          <label
            htmlFor="ownership-audit-from"
            className="mb-1.5 block text-xs font-medium text-[var(--foreground-secondary)]"
          >
            From date
          </label>

          <input
            id="ownership-audit-from"
            type="date"
            value={fromDate}
            max={toDate || undefined}
            onChange={(event) => onFromDateChange(event.target.value)}
            className={fieldClassName}
          />
        </div>

        <div className="min-w-0">
          <label
            htmlFor="ownership-audit-to"
            className="mb-1.5 block text-xs font-medium text-[var(--foreground-secondary)]"
          >
            To date
          </label>

          <input
            id="ownership-audit-to"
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
          disabled={!hasActiveFilters}
          onClick={onReset}
          leadingIcon={<X className="h-4 w-4" />}
        >
          Clear filters
        </Button>
      </div>
    </Card>
  );
}
