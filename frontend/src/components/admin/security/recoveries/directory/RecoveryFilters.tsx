
'use client';

// -----------------------------------------------------------------------------
// sisiMove — Recovery Filters
// -----------------------------------------------------------------------------
//
// Responsibilities:
// - Provide controlled filters for recovery records.
// - Support lifecycle, type, expiry, token, and usability filtering.
// - Support requested-date and expiry-date ranges.
// - Delegate filter state and filtering logic to the parent.
//
// -----------------------------------------------------------------------------

import {
  Input,
  Select,
} from '@/components/ui';

import type {
  AdminRecoveryFilters,
} from '@/features/admin/security/recoveries/models';

import {
  AdminRecoveryExpiryFilter,
  AdminRecoveryStatus,
  AdminRecoveryTokenFilter,
  AdminRecoveryType,
} from '@/features/admin/security/recoveries/models';

// -----------------------------------------------------------------------------
// Types
// -----------------------------------------------------------------------------

export interface RecoveryFiltersProps {
  readonly filters: AdminRecoveryFilters;
  readonly onChange: (
    changes: Partial<AdminRecoveryFilters>,
  ) => void;
  readonly disabled?: boolean;
  readonly className?: string;
}

// -----------------------------------------------------------------------------
// Select Options
// -----------------------------------------------------------------------------

const STATUS_OPTIONS = [
  { label: 'All statuses', value: 'ALL' },
  { label: 'Pending', value: AdminRecoveryStatus.PENDING },
  { label: 'Completed', value: AdminRecoveryStatus.COMPLETED },
  { label: 'Cancelled', value: AdminRecoveryStatus.CANCELLED },
  { label: 'Expired', value: AdminRecoveryStatus.EXPIRED },
];

const TYPE_OPTIONS = [
  { label: 'All types', value: 'ALL' },
  {
    label: 'Password reset',
    value: AdminRecoveryType.PASSWORD_RESET,
  },
  {
    label: 'Account recovery',
    value: AdminRecoveryType.ACCOUNT_RECOVERY,
  },
];

const EXPIRY_OPTIONS = [
  {
    label: 'All expiry states',
    value: AdminRecoveryExpiryFilter.ALL,
  },
  {
    label: 'Not expired',
    value: AdminRecoveryExpiryFilter.NOT_EXPIRED,
  },
  {
    label: 'Expired',
    value: AdminRecoveryExpiryFilter.EXPIRED,
  },
  {
    label: 'Expiring soon',
    value: AdminRecoveryExpiryFilter.EXPIRING_SOON,
  },
];

const TOKEN_OPTIONS = [
  {
    label: 'All token states',
    value: AdminRecoveryTokenFilter.ALL,
  },
  {
    label: 'Token present',
    value: AdminRecoveryTokenFilter.PRESENT,
  },
  {
    label: 'Token absent',
    value: AdminRecoveryTokenFilter.ABSENT,
  },
];

const USABILITY_OPTIONS = [
  { label: 'All usability states', value: '' },
  { label: 'Usable', value: 'true' },
  { label: 'Not usable', value: 'false' },
];

// -----------------------------------------------------------------------------
// Recovery Filters
// -----------------------------------------------------------------------------

export function RecoveryFilters({
  filters,
  onChange,
  disabled = false,
  className,
}: RecoveryFiltersProps) {
  return (
    <div
      className={className}
      aria-label="Recovery filters"
    >
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">

        {/* Recovery Status */}

        <Select
          id="recovery-filter-status"
          label="Status"
          value={filters.status}
          options={STATUS_OPTIONS}
          onChange={(event) => {
            onChange({
              status: event.target.value as AdminRecoveryFilters['status'],
            });
          }}
          disabled={disabled}
          fullWidth
        />

        {/* Recovery Type */}

        <Select
          id="recovery-filter-type"
          label="Recovery type"
          value={filters.type}
          options={TYPE_OPTIONS}
          onChange={(event) => {
            onChange({
              type: event.target.value as AdminRecoveryFilters['type'],
            });
          }}
          disabled={disabled}
          fullWidth
        />

        {/* Expiry State */}

        <Select
          id="recovery-filter-expiry"
          label="Expiry state"
          value={filters.expiry}
          options={EXPIRY_OPTIONS}
          onChange={(event) => {
            onChange({
              expiry: event.target.value as AdminRecoveryExpiryFilter,
            });
          }}
          disabled={disabled}
          fullWidth
        />

        {/* Recovery Token */}

        <Select
          id="recovery-filter-token"
          label="Recovery token"
          value={filters.token}
          options={TOKEN_OPTIONS}
          onChange={(event) => {
            onChange({
              token: event.target.value as AdminRecoveryTokenFilter,
            });
          }}
          disabled={disabled}
          fullWidth
        />

        {/* Usability */}

        <Select
          id="recovery-filter-usability"
          label="Usability"
          value={
            filters.isUsable === null
              ? ''
              : String(filters.isUsable)
          }
          options={USABILITY_OPTIONS}
          onChange={(event) => {
            const value = event.target.value;

            onChange({
              isUsable:
                value === ''
                  ? null
                  : value === 'true',
            });
          }}
          disabled={disabled}
          fullWidth
        />

      </div>

      {/* Date Range Filters */}

      <div className="mt-5 space-y-4">

        {/* Requested Date Range */}

        <div>
          <h3 className="mb-3 text-sm font-medium text-[var(--foreground)]">
            Requested date range
          </h3>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">

            <Input
              id="recovery-filter-requested-from"
              type="date"
              label="Requested from"
              value={filters.requestedFrom ?? ''}
              onChange={(event) => {
                onChange({
                  requestedFrom: event.target.value || null,
                });
              }}
              disabled={disabled}
              fullWidth
            />

            <Input
              id="recovery-filter-requested-to"
              type="date"
              label="Requested to"
              value={filters.requestedTo ?? ''}
              onChange={(event) => {
                onChange({
                  requestedTo: event.target.value || null,
                });
              }}
              disabled={disabled}
              fullWidth
            />

          </div>
        </div>

        {/* Expiry Date Range */}

        <div>
          <h3 className="mb-3 text-sm font-medium text-[var(--foreground)]">
            Expiry date range
          </h3>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">

            <Input
              id="recovery-filter-expires-from"
              type="date"
              label="Expires from"
              value={filters.expiresFrom ?? ''}
              onChange={(event) => {
                onChange({
                  expiresFrom: event.target.value || null,
                });
              }}
              disabled={disabled}
              fullWidth
            />

            <Input
              id="recovery-filter-expires-to"
              type="date"
              label="Expires to"
              value={filters.expiresTo ?? ''}
              onChange={(event) => {
                onChange({
                  expiresTo: event.target.value || null,
                });
              }}
              disabled={disabled}
              fullWidth
            />

          </div>
        </div>

      </div>
    </div>
  );
}
