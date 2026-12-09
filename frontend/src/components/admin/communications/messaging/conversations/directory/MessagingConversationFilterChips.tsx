
'use client';

// -----------------------------------------------------------------------------
// sisiMove — Messaging Conversation Filter Chips
// -----------------------------------------------------------------------------

import { Badge, Button } from '@/components/ui';

import {
  AdminMessagingConversationStatus,
  AdminMessagingConversationType,
} from '@/features/admin/communications/messaging/models';

import type {
  AdminMessagingConversationFilters,
} from '@/features/admin/communications/messaging/models';

export interface MessagingConversationFilterChipsProps {
  readonly filters: AdminMessagingConversationFilters;
  readonly onRemove: (
    key: keyof AdminMessagingConversationFilters,
  ) => void;
  readonly onClearAll: () => void;
}

const TYPE_LABELS: Record<AdminMessagingConversationType, string> = {
  [AdminMessagingConversationType.JOURNEY]: 'Journey',
  [AdminMessagingConversationType.DIRECT]: 'Direct',
};

const STATUS_LABELS: Record<AdminMessagingConversationStatus, string> = {
  [AdminMessagingConversationStatus.ACTIVE]: 'Active',
  [AdminMessagingConversationStatus.CLOSED]: 'Closed',
};

export function MessagingConversationFilterChips({
  filters,
  onRemove,
  onClearAll,
}: MessagingConversationFilterChipsProps) {
  const chips: {
    key: keyof AdminMessagingConversationFilters;
    label: string;
  }[] = [];

  if (filters.type) {
    chips.push({
      key: 'type',
      label: `Type: ${TYPE_LABELS[filters.type]}`,
    });
  }

  if (filters.status) {
    chips.push({
      key: 'status',
      label: `Status: ${STATUS_LABELS[filters.status]}`,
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
