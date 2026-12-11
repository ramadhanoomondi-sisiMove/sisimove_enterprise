
'use client';

import { Button } from '@/components/ui';

import type {
  NotificationFiltersValue,
} from './NotificationFilters';

// =============================================================================
// Types
// =============================================================================

export interface NotificationFilterChipsProps {
  readonly value: NotificationFiltersValue;
  readonly onChange: (value: NotificationFiltersValue) => void;
  readonly disabled?: boolean;
}

// =============================================================================
// Component
// =============================================================================

export function NotificationFilterChips({
  value,
  onChange,
  disabled = false,
}: NotificationFilterChipsProps) {
  const activeFilters = [
    ...(value.type !== 'ALL'
      ? [{ key: 'type' as const, label: 'Type', value: value.type }]
      : []),

    ...(value.status !== 'ALL'
      ? [{ key: 'status' as const, label: 'Status', value: value.status }]
      : []),

    ...(value.priority !== 'ALL'
      ? [{
          key: 'priority' as const,
          label: 'Priority',
          value: value.priority,
        }]
      : []),
  ];

  if (activeFilters.length === 0) {
    return null;
  }

  const removeFilter = (
    key: keyof NotificationFiltersValue,
  ) => {
    onChange({
      ...value,
      [key]: 'ALL',
    });
  };

  const clearAll = () => {
    onChange({
      type: 'ALL',
      status: 'ALL',
      priority: 'ALL',
    });
  };

  return (
    <div className="flex flex-wrap items-center gap-2">
      <span className="text-xs font-medium text-[var(--foreground-secondary)]">
        Active filters:
      </span>

      {activeFilters.map((filter) => (
        <span
          key={filter.key}
          className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--surface-secondary)] py-1 pl-3 pr-1.5 text-xs text-[var(--foreground)]"
        >
          <span className="text-[var(--foreground-secondary)]">
            {filter.label}:
          </span>

          <span className="font-medium">
            {filter.value}
          </span>

          <button
            type="button"
            disabled={disabled}
            aria-label={`Remove ${filter.label.toLowerCase()} filter`}
            onClick={() => removeFilter(filter.key)}
            className="flex h-5 w-5 items-center justify-center rounded-full text-[var(--foreground-secondary)] transition-colors hover:bg-[var(--border)] hover:text-[var(--foreground)] disabled:cursor-not-allowed disabled:opacity-50"
          >
            ×
          </button>
        </span>
      ))}

      <Button
        type="button"
        variant="ghost"
        size="sm"
        disabled={disabled}
        onClick={clearAll}
      >
        Clear all
      </Button>
    </div>
  );
}

export default NotificationFilterChips;
