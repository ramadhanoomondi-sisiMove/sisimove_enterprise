
'use client';

// -----------------------------------------------------------------------------
// sisiMove — Admin Messaging Message Filter Chips
// -----------------------------------------------------------------------------
//
// Responsibilities:
// - Display currently active message filters.
// - Allow individual filter removal.
// - Support clearing all filters.
// - Keep filter state in the parent directory.
//
// -----------------------------------------------------------------------------

import {
  X,
  SlidersHorizontal,
} from 'lucide-react';

import {
  Button,
} from '@/components/ui';

import type {
  AdminMessagingMessageFilters,
} from '@/features/admin/communications/messaging/models';

import {
  cn,
} from '@/foundation/utils/cn';

// =============================================================================
// Types
// =============================================================================

export interface MessagingMessageFilterChipsProps {
  readonly filters: AdminMessagingMessageFilters;
  readonly onRemove: (
    key: keyof AdminMessagingMessageFilters,
  ) => void;
  readonly onClearAll: () => void;
  readonly className?: string;
}

// =============================================================================
// Labels
// =============================================================================

const FILTER_LABELS: Record<
  keyof AdminMessagingMessageFilters,
  string
> = {
  conversationPublicId: 'Conversation',
  senderPublicId: 'Sender',
  status: 'Status',
  type: 'Type',
  assetPublicId: 'Asset',
};

// =============================================================================
// Component
// =============================================================================

export function MessagingMessageFilterChips({
  filters,
  onRemove,
  onClearAll,
  className,
}: MessagingMessageFilterChipsProps) {
  const activeFilters = (
    Object.entries(filters) as [
      keyof AdminMessagingMessageFilters,
      string | undefined,
    ][]
  ).filter(([, value]) =>
    value !== undefined &&
    value !== null &&
    value.trim() !== '',
  );

  if (activeFilters.length === 0) {
    return null;
  }

  return (
    <div
      className={cn(
        'flex min-w-0 flex-wrap items-center gap-2',
        className,
      )}
      aria-label="Active message filters"
    >
      {/* Filter Indicator */}

      <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--foreground-muted)]">
        <SlidersHorizontal
          size={14}
          aria-hidden="true"
        />

        Active filters:
      </span>

      {/* Active Filter Chips */}

      {activeFilters.map(([key, value]) => (
        <span
          key={key}
          className="inline-flex max-w-full items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--background-subtle)] py-1 pl-3 pr-1 text-xs text-[var(--foreground-secondary)]"
        >
          <span className="font-medium">
            {FILTER_LABELS[key]}:
          </span>

          <span
            className="max-w-40 truncate"
            title={value}
          >
            {value}
          </span>

          <button
            type="button"
            onClick={() => onRemove(key)}
            aria-label={`Remove ${FILTER_LABELS[key]} filter`}
            className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-[var(--foreground-muted)] transition-colors hover:bg-[var(--background)] hover:text-[var(--foreground)]"
          >
            <X
              size={12}
              aria-hidden="true"
            />
          </button>
        </span>
      ))}

      {/* Clear All */}

      <Button
        type="button"
        variant="ghost"
        size="sm"
        onClick={onClearAll}
        className="h-7 px-2 text-xs"
      >
        Clear all
      </Button>
    </div>
  );
}

export default MessagingMessageFilterChips;
