
'use client';

// -----------------------------------------------------------------------------
// sisiMove — Messaging Conversation Filters
// -----------------------------------------------------------------------------

import {
  AdminMessagingConversationStatus,
  AdminMessagingConversationType,
} from '@/features/admin/communications/messaging/models';

import type {
  AdminMessagingConversationFilters,
} from '@/features/admin/communications/messaging/models';

export interface MessagingConversationFiltersProps {
  readonly value: AdminMessagingConversationFilters;
  readonly onChange: (filters: AdminMessagingConversationFilters) => void;
  readonly disabled?: boolean;
}

const TYPE_OPTIONS = [
  { value: '', label: 'All types' },
  { value: AdminMessagingConversationType.JOURNEY, label: 'Journey' },
  { value: AdminMessagingConversationType.DIRECT, label: 'Direct' },
];

const STATUS_OPTIONS = [
  { value: '', label: 'All statuses' },
  { value: AdminMessagingConversationStatus.ACTIVE, label: 'Active' },
  { value: AdminMessagingConversationStatus.CLOSED, label: 'Closed' },
];

const fieldClassName =
  'min-h-10 w-full rounded-[var(--radius-md)] border border-[var(--border)] bg-[var(--surface)] px-3 py-2 text-sm text-[var(--foreground)] outline-none focus:border-[var(--brand)] focus:ring-2 focus:ring-[var(--brand)]/15 disabled:cursor-not-allowed disabled:opacity-60';

export function MessagingConversationFilters({
  value,
  onChange,
  disabled = false,
}: MessagingConversationFiltersProps) {
  const update = <K extends keyof AdminMessagingConversationFilters>(
    key: K,
    nextValue: AdminMessagingConversationFilters[K] | undefined,
  ): void => {
    onChange({
      ...value,
      [key]: nextValue,
    });
  };

  return (
    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
      <div>
        <label
          htmlFor="messaging-conversation-type-filter"
          className="mb-1.5 block text-sm font-medium text-[var(--foreground-secondary)]"
        >
          Conversation type
        </label>

        <select
          id="messaging-conversation-type-filter"
          value={value.type ?? ''}
          onChange={(event) =>
            update(
              'type',
              event.target.value
                ? (event.target.value as AdminMessagingConversationType)
                : undefined,
            )
          }
          disabled={disabled}
          className={fieldClassName}
        >
          {TYPE_OPTIONS.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label
          htmlFor="messaging-conversation-status-filter"
          className="mb-1.5 block text-sm font-medium text-[var(--foreground-secondary)]"
        >
          Status
        </label>

        <select
          id="messaging-conversation-status-filter"
          value={value.status ?? ''}
          onChange={(event) =>
            update(
              'status',
              event.target.value
                ? (event.target.value as AdminMessagingConversationStatus)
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
    </div>
  );
}
