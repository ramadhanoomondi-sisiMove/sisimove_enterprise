
'use client';

// -----------------------------------------------------------------------------
// sisiMove — Recovery Filter Chips
// -----------------------------------------------------------------------------
//
// Responsibilities:
// - Display currently active recovery filters.
// - Allow individual filters to be removed.
// - Support search, status, type, expiry, token, usability and date filters.
// - Provide a clear-all action.
//
// Filter state remains owned by the parent directory and filter hook.
//
// -----------------------------------------------------------------------------

import {
  Button,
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

export interface RecoveryFilterChipsProps {
  readonly filters: AdminRecoveryFilters;
  readonly onChange: (
    changes: Partial<AdminRecoveryFilters>,
  ) => void;
  readonly onClearAll: () => void;
  readonly className?: string;
}

interface RecoveryFilterChip {
  readonly id: string;
  readonly label: string;
  readonly onRemove: () => void;
}

// -----------------------------------------------------------------------------
// Label Helpers
// -----------------------------------------------------------------------------

function getStatusLabel(status: AdminRecoveryStatus): string {
  switch (status) {
    case AdminRecoveryStatus.PENDING:
      return 'Pending';

    case AdminRecoveryStatus.COMPLETED:
      return 'Completed';

    case AdminRecoveryStatus.CANCELLED:
      return 'Cancelled';

    case AdminRecoveryStatus.EXPIRED:
      return 'Expired';

    default:
      return String(status);
  }
}

function getTypeLabel(type: AdminRecoveryType): string {
  switch (type) {
    case AdminRecoveryType.PASSWORD_RESET:
      return 'Password reset';

    case AdminRecoveryType.ACCOUNT_RECOVERY:
      return 'Account recovery';

    default:
      return String(type);
  }
}

function getExpiryLabel(expiry: AdminRecoveryExpiryFilter): string {
  switch (expiry) {
    case AdminRecoveryExpiryFilter.EXPIRED:
      return 'Expired';

    case AdminRecoveryExpiryFilter.NOT_EXPIRED:
      return 'Not expired';

    case AdminRecoveryExpiryFilter.EXPIRING_SOON:
      return 'Expiring soon';

    default:
      return String(expiry);
  }
}

function getTokenLabel(token: AdminRecoveryTokenFilter): string {
  switch (token) {
    case AdminRecoveryTokenFilter.PRESENT:
      return 'Token present';

    case AdminRecoveryTokenFilter.ABSENT:
      return 'Token absent';

    default:
      return String(token);
  }
}

// -----------------------------------------------------------------------------
// Date Formatting
// -----------------------------------------------------------------------------

function formatDateLabel(value: string): string {
  const date = new Date(`${value}T00:00:00`);

  if (Number.isNaN(date.getTime())) {
    return value;
  }

  return new Intl.DateTimeFormat('en-KE', {
    dateStyle: 'medium',
    timeZone: 'Africa/Nairobi',
  }).format(date);
}

// -----------------------------------------------------------------------------
// Recovery Filter Chips
// -----------------------------------------------------------------------------

export function RecoveryFilterChips({
  filters,
  onChange,
  onClearAll,
  className,
}: RecoveryFilterChipsProps) {
  // ---------------------------------------------------------------------------
  // Active Filter Collection
  // ---------------------------------------------------------------------------

  const chips: RecoveryFilterChip[] = [];

  if (filters.search.trim()) {
    chips.push({
      id: 'search',
      label: `Search: ${filters.search.trim()}`,
      onRemove: () => onChange({ search: '' }),
    });
  }

  if (filters.status !== 'ALL') {
    chips.push({
      id: 'status',
      label: `Status: ${getStatusLabel(filters.status as AdminRecoveryStatus)}`,
      onRemove: () => onChange({ status: 'ALL' }),
    });
  }

  if (filters.type !== 'ALL') {
    chips.push({
      id: 'type',
      label: `Type: ${getTypeLabel(filters.type as AdminRecoveryType)}`,
      onRemove: () => onChange({ type: 'ALL' }),
    });
  }

  if (filters.expiry !== AdminRecoveryExpiryFilter.ALL) {
    chips.push({
      id: 'expiry',
      label: `Expiry: ${getExpiryLabel(filters.expiry)}`,
      onRemove: () => onChange({
        expiry: AdminRecoveryExpiryFilter.ALL,
      }),
    });
  }

  if (filters.token !== AdminRecoveryTokenFilter.ALL) {
    chips.push({
      id: 'token',
      label: `Token: ${getTokenLabel(filters.token)}`,
      onRemove: () => onChange({
        token: AdminRecoveryTokenFilter.ALL,
      }),
    });
  }

  if (filters.isUsable !== null) {
    chips.push({
      id: 'usability',
      label: filters.isUsable ? 'Usable' : 'Not usable',
      onRemove: () => onChange({ isUsable: null }),
    });
  }

  if (filters.requestedFrom) {
    chips.push({
      id: 'requested-from',
      label: `Requested from: ${formatDateLabel(filters.requestedFrom)}`,
      onRemove: () => onChange({ requestedFrom: null }),
    });
  }

  if (filters.requestedTo) {
    chips.push({
      id: 'requested-to',
      label: `Requested to: ${formatDateLabel(filters.requestedTo)}`,
      onRemove: () => onChange({ requestedTo: null }),
    });
  }

  if (filters.expiresFrom) {
    chips.push({
      id: 'expires-from',
      label: `Expires from: ${formatDateLabel(filters.expiresFrom)}`,
      onRemove: () => onChange({ expiresFrom: null }),
    });
  }

  if (filters.expiresTo) {
    chips.push({
      id: 'expires-to',
      label: `Expires to: ${formatDateLabel(filters.expiresTo)}`,
      onRemove: () => onChange({ expiresTo: null }),
    });
  }

  // ---------------------------------------------------------------------------
  // Render
  // ---------------------------------------------------------------------------

  if (chips.length === 0) {
    return null;
  }

  return (
    <div
      className={className}
      aria-label="Active recovery filters"
    >
      <div className="flex flex-wrap items-center gap-2">

        {chips.map((chip) => (
          <span
            key={chip.id}
            className="inline-flex items-center gap-1 rounded-full border border-[var(--border)] bg-[var(--background-subtle)] py-1 pl-3 pr-1"
          >
            <span className="text-xs text-[var(--foreground-secondary)]">
              {chip.label}
            </span>

            <button
              type="button"
              onClick={chip.onRemove}
              aria-label={`Remove ${chip.label} filter`}
              className="inline-flex size-6 items-center justify-center rounded-full text-[var(--foreground-muted)] transition-colors hover:bg-[var(--background-muted)] hover:text-[var(--foreground)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand)]"
            >
              <span aria-hidden="true">×</span>
            </button>
          </span>
        ))}

        <Button
          type="button"
          variant="ghost"
          size="sm"
          onClick={onClearAll}
        >
          Clear all
        </Button>

      </div>
    </div>
  );
}
