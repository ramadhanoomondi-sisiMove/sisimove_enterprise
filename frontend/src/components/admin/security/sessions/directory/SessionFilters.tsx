'use client';

import { Select } from '@/components/ui';

import {
  AdminSessionStatus,
} from '@/features/admin/security/sessions/models/admin-session.enums';

import type {
  AdminSessionFilters,
} from '@/features/admin/security/sessions/models/admin-session-filters.model';

export interface SessionFiltersProps {
  readonly filters: AdminSessionFilters;
  readonly onChange: (
    updates: Partial<AdminSessionFilters>,
  ) => void;
  readonly onReset: () => void;
}

const STATUS_OPTIONS = [
  { value: 'ALL', label: 'All statuses' },
  { value: AdminSessionStatus.ACTIVE, label: 'Active' },
  { value: AdminSessionStatus.EXPIRED, label: 'Expired' },
  { value: AdminSessionStatus.REVOKED, label: 'Revoked' },
];

const inputClassName =
  'min-h-10 w-full rounded-[var(--radius-md)] border border-[var(--border)] bg-[var(--surface)] px-3 text-sm text-[var(--foreground)] outline-none transition-colors focus:border-[var(--brand)] focus:ring-2 focus:ring-[var(--brand)]/10';

export function SessionFilters({
  filters,
  onChange,
  onReset,
}: SessionFiltersProps) {
  const hasFilters = Boolean(
    filters.status !== 'ALL' ||
    filters.identityPublicId ||
    filters.devicePublicId ||
    filters.countryCode ||
    filters.city ||
    filters.fromDate ||
    filters.toDate,
  );

  return (
    <div className="rounded-[var(--radius-lg)] border border-[var(--border)] bg-[var(--surface)] p-4">
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
        <Select
          label="Status"
          value={filters.status}
          onChange={(event) => {
            onChange({
              status: event.target.value as AdminSessionFilters['status'],
            });
          }}
          options={STATUS_OPTIONS}
        />

        <div className="flex flex-col gap-1.5">
          <label
            htmlFor="session-identity-filter"
            className="text-sm font-medium text-[var(--foreground)]"
          >
            Identity public ID
          </label>
          <input
            id="session-identity-filter"
            className={inputClassName}
            value={filters.identityPublicId}
            onChange={(event) =>
              onChange({ identityPublicId: event.target.value })
            }
            placeholder="Filter identity"
          />
        </div>

        <div className="flex flex-col gap-1.5">
          <label
            htmlFor="session-device-filter"
            className="text-sm font-medium text-[var(--foreground)]"
          >
            Device public ID
          </label>
          <input
            id="session-device-filter"
            className={inputClassName}
            value={filters.devicePublicId}
            onChange={(event) =>
              onChange({ devicePublicId: event.target.value })
            }
            placeholder="Filter device"
          />
        </div>

        <div className="flex flex-col gap-1.5">
          <label
            htmlFor="session-country-filter"
            className="text-sm font-medium text-[var(--foreground)]"
          >
            Country code
          </label>
          <input
            id="session-country-filter"
            className={inputClassName}
            value={filters.countryCode}
            onChange={(event) =>
              onChange({ countryCode: event.target.value.toUpperCase() })
            }
            placeholder="e.g. KE"
            maxLength={2}
          />
        </div>

        <div className="flex flex-col gap-1.5">
          <label
            htmlFor="session-city-filter"
            className="text-sm font-medium text-[var(--foreground)]"
          >
            City
          </label>
          <input
            id="session-city-filter"
            className={inputClassName}
            value={filters.city}
            onChange={(event) =>
              onChange({ city: event.target.value })
            }
            placeholder="Filter city"
          />
        </div>

        <div className="flex flex-col gap-1.5">
          <label
            htmlFor="session-from-date"
            className="text-sm font-medium text-[var(--foreground)]"
          >
            Created from
          </label>
          <input
            id="session-from-date"
            type="date"
            className={inputClassName}
            value={filters.fromDate}
            onChange={(event) =>
              onChange({ fromDate: event.target.value })
            }
          />
        </div>

        <div className="flex flex-col gap-1.5">
          <label
            htmlFor="session-to-date"
            className="text-sm font-medium text-[var(--foreground)]"
          >
            Created to
          </label>
          <input
            id="session-to-date"
            type="date"
            className={inputClassName}
            value={filters.toDate}
            min={filters.fromDate || undefined}
            onChange={(event) =>
              onChange({ toDate: event.target.value })
            }
          />
        </div>
      </div>

      {hasFilters && (
        <div className="mt-4 flex justify-end">
          <button
            type="button"
            onClick={onReset}
            className="text-sm font-medium text-[var(--brand)] hover:underline"
          >
            Clear filters
          </button>
        </div>
      )}
    </div>
  );
}