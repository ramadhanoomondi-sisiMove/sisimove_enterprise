
'use client';

import { Button } from '@/components/ui';


import type {
  AdminOtpChallengeFilters,
} from '@/features/admin/security/otp-challenges/models';

import { cn } from '@/foundation/utils/cn';

export interface OtpChallengeFilterChipsProps {
  readonly filters: AdminOtpChallengeFilters;
  readonly onChange: (changes: Partial<AdminOtpChallengeFilters>) => void;
  readonly onClearAll: () => void;
  readonly className?: string;
}

interface FilterChip {
  readonly id: string;
  readonly label: string;
  readonly onRemove: () => void;
}

export function OtpChallengeFilterChips({
  filters,
  onChange,
  onClearAll,
  className,
}: OtpChallengeFilterChipsProps) {
  const chips: FilterChip[] = [];

  if (filters.status) {
    chips.push({
      id: 'status',
      label: `Status: ${filters.status.replaceAll('_', ' ')}`,
      onRemove: () => onChange({ status: null }),
    });
  }

  if (filters.purpose) {
    chips.push({
      id: 'purpose',
      label: `Purpose: ${filters.purpose.replaceAll('_', ' ')}`,
      onRemove: () => onChange({ purpose: null }),
    });
  }

  if (filters.createdFrom) {
    chips.push({
      id: 'created-from',
      label: `From: ${filters.createdFrom}`,
      onRemove: () => onChange({ createdFrom: null }),
    });
  }

  if (filters.createdTo) {
    chips.push({
      id: 'created-to',
      label: `To: ${filters.createdTo}`,
      onRemove: () => onChange({ createdTo: null }),
    });
  }

  if (filters.expired !== null) {
    chips.push({
      id: 'expired',
      label: filters.expired ? 'Expired' : 'Not expired',
      onRemove: () => onChange({ expired: null }),
    });
  }

  if (filters.search.trim()) {
    chips.push({
      id: 'search',
      label: `Search: ${filters.search.trim()}`,
      onRemove: () => onChange({ search: '' }),
    });
  }

  if (chips.length === 0) {
    return null;
  }

  return (
    <div
      className={cn('flex min-w-0 flex-wrap items-center gap-2', className)}
      aria-label="Active filters"
    >
      {chips.map((chip) => (
        <span
          key={chip.id}
          className="inline-flex max-w-full items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--background-muted)] py-1 pl-3 pr-1 text-xs text-[var(--foreground-secondary)]"
        >
          <span className="truncate">{chip.label}</span>

          <button
            type="button"
            onClick={chip.onRemove}
            aria-label={`Remove ${chip.label} filter`}
            className="rounded-full p-1 text-current transition-colors hover:bg-[var(--border)] focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--brand)]"
          >
            <svg
              viewBox="0 0 20 20"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.75"
              className="h-3 w-3"
              aria-hidden="true"
            >
              <path
                d="M5 5l10 10M15 5 5 15"
                strokeLinecap="round"
              />
            </svg>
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
  );
}
