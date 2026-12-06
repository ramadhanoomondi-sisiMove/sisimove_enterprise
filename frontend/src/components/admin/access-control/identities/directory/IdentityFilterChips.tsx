'use client';

import { Badge, Button } from '@/components/ui';

import {
  AdminIdentityStatus,
} from '@/features/admin/access-control/identities/models';

import type {
  AdminIdentityFilters,
} from '@/features/admin/access-control/identities/models';

export interface IdentityFilterChipsProps {
  readonly filters: AdminIdentityFilters;
  readonly onRemove: (key: keyof AdminIdentityFilters) => void;
  readonly onClearAll: () => void;
}

const STATUS_LABELS: Record<AdminIdentityStatus, string> = {
  [AdminIdentityStatus.PENDING]: 'Pending',
  [AdminIdentityStatus.ACTIVE]: 'Active',
  [AdminIdentityStatus.SUSPENDED]: 'Suspended',
  [AdminIdentityStatus.CLOSED]: 'Closed',
};

export function IdentityFilterChips({
  filters,
  onRemove,
  onClearAll,
}: IdentityFilterChipsProps) {
  const chips: {
    key: keyof AdminIdentityFilters;
    label: string;
  }[] = [];

  if (filters.search) {
    chips.push({ key: 'search', label: `Search: ${filters.search}` });
  }

  if (filters.status) {
    chips.push({
      key: 'status',
      label: `Status: ${STATUS_LABELS[filters.status]}`,
    });
  }

  if (filters.rolePublicId) {
    chips.push({
      key: 'rolePublicId',
      label: `Role: ${filters.rolePublicId}`,
    });
  }

  if (filters.createdFrom) {
    chips.push({
      key: 'createdFrom',
      label: `From: ${filters.createdFrom.slice(0, 10)}`,
    });
  }

  if (filters.createdTo) {
    chips.push({
      key: 'createdTo',
      label: `To: ${filters.createdTo.slice(0, 10)}`,
    });
  }

  if (chips.length === 0) {
    return null;
  }

  return (
    <div className="flex flex-wrap items-center gap-2">
      {chips.map((chip) => (
        <Badge
          key={chip.key}
          variant="outline"
          className="gap-2 py-1"
        >
          <span>{chip.label}</span>
          <button
            type="button"
            aria-label={`Remove ${chip.label} filter`}
            onClick={() => onRemove(chip.key)}
            className="font-semibold text-[var(--foreground-muted)] hover:text-[var(--foreground)]"
          >
            ×
          </button>
        </Badge>
      ))}

      <Button
        type="button"
        size="sm"
        variant="ghost"
        onClick={onClearAll}
      >
        Clear all
      </Button>
    </div>
  );
}