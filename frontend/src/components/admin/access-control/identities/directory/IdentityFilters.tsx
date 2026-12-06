'use client';

import {
  AdminIdentityStatus,
} from '@/features/admin/access-control/identities/models';

import type {
  AdminIdentityFilters,
} from '@/features/admin/access-control/identities/models';

export interface IdentityFiltersProps {
  readonly value: AdminIdentityFilters;
  readonly onChange: (filters: AdminIdentityFilters) => void;
  readonly disabled?: boolean;
}

const STATUS_OPTIONS = [
  { value: '', label: 'All statuses' },
  { value: AdminIdentityStatus.PENDING, label: 'Pending' },
  { value: AdminIdentityStatus.ACTIVE, label: 'Active' },
  { value: AdminIdentityStatus.SUSPENDED, label: 'Suspended' },
  { value: AdminIdentityStatus.CLOSED, label: 'Closed' },
];

const fieldClassName =
  'min-h-10 w-full rounded-[var(--radius-md)] border border-[var(--border)] bg-[var(--surface)] px-3 py-2 text-sm text-[var(--foreground)] outline-none focus:border-[var(--brand)] focus:ring-2 focus:ring-[var(--brand)]/15 disabled:cursor-not-allowed disabled:opacity-60';

export function IdentityFilters({
  value,
  onChange,
  disabled = false,
}: IdentityFiltersProps) {
  const update = <K extends keyof AdminIdentityFilters>(
    key: K,
    nextValue: AdminIdentityFilters[K] | undefined,
  ) => {
    onChange({
      ...value,
      [key]: nextValue,
    });
  };

  return (
    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
      <div>
        <label
          htmlFor="identity-status-filter"
          className="mb-1.5 block text-sm font-medium text-[var(--foreground-secondary)]"
        >
          Status
        </label>

        <select
          id="identity-status-filter"
          value={value.status ?? ''}
          onChange={(event) =>
            update(
              'status',
              event.target.value
                ? (event.target.value as AdminIdentityStatus)
                : undefined,
            )
          }
          disabled={disabled}
          className={fieldClassName}
        >
          {STATUS_OPTIONS.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label
          htmlFor="identity-role-filter"
          className="mb-1.5 block text-sm font-medium text-[var(--foreground-secondary)]"
        >
          Role public ID
        </label>

        <input
          id="identity-role-filter"
          type="text"
          value={value.rolePublicId ?? ''}
          onChange={(event) =>
            update('rolePublicId', event.target.value || undefined)
          }
          placeholder="Filter by role ID"
          disabled={disabled}
          className={fieldClassName}
        />
      </div>

      <div>
        <label
          htmlFor="identity-created-from"
          className="mb-1.5 block text-sm font-medium text-[var(--foreground-secondary)]"
        >
          Created from
        </label>

        <input
          id="identity-created-from"
          type="date"
          value={value.createdFrom?.slice(0, 10) ?? ''}
          onChange={(event) =>
            update(
              'createdFrom',
              event.target.value
                ? new Date(`${event.target.value}T00:00:00.000Z`).toISOString()
                : undefined,
            )
          }
          disabled={disabled}
          className={fieldClassName}
        />
      </div>

      <div>
        <label
          htmlFor="identity-created-to"
          className="mb-1.5 block text-sm font-medium text-[var(--foreground-secondary)]"
        >
          Created to
        </label>

        <input
          id="identity-created-to"
          type="date"
          value={value.createdTo?.slice(0, 10) ?? ''}
          onChange={(event) =>
            update(
              'createdTo',
              event.target.value
                ? new Date(`${event.target.value}T23:59:59.999Z`).toISOString()
                : undefined,
            )
          }
          disabled={disabled}
          className={fieldClassName}
        />
      </div>
    </div>
  );
}