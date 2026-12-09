
'use client';

// -----------------------------------------------------------------------------
// sisiMove — Admin Messaging Message Filters
// -----------------------------------------------------------------------------
//
// Responsibilities:
// - Filter messages using supported backend filter fields.
// - Support conversation, sender and asset public IDs.
// - Support message type and lifecycle status.
// - Delegate filter state to the parent directory.
// - Avoid introducing unsupported query parameters.
//
// -----------------------------------------------------------------------------

import type {
  AdminMessagingMessageFilters,
} from '@/features/admin/communications/messaging/models';

import {
  AdminMessagingMessageStatus,
  AdminMessagingMessageType,
} from '@/features/admin/communications/messaging/models';

import {
  cn,
} from '@/foundation/utils/cn';

// =============================================================================
// Types
// =============================================================================

export interface MessagingMessageFiltersProps {
  readonly value: AdminMessagingMessageFilters;
  readonly onChange: (
    filters: AdminMessagingMessageFilters,
  ) => void;
  readonly disabled?: boolean;
  readonly className?: string;
}

// =============================================================================
// Component
// =============================================================================

export function MessagingMessageFilters({
  value,
  onChange,
  disabled = false,
  className,
}: MessagingMessageFiltersProps) {
  // ---------------------------------------------------------------------------
  // Styles
  // ---------------------------------------------------------------------------

  const inputClassName = cn(
    'h-10 w-full rounded-lg border border-[var(--border)]',
    'bg-[var(--surface)] px-3 text-sm text-[var(--foreground)]',
    'outline-none transition-colors',
    'focus:border-[var(--primary)] focus:ring-2 focus:ring-[var(--primary)]/10',
    'disabled:cursor-not-allowed disabled:opacity-50',
  );

  const labelClassName =
    'block text-xs font-medium text-[var(--foreground-secondary)]';

  // ---------------------------------------------------------------------------
  // Filter Updates
  // ---------------------------------------------------------------------------

  function updateFilter(
    key: keyof AdminMessagingMessageFilters,
    nextValue: string,
  ): void {
    const nextFilters = {
      ...value,
    };

    if (nextValue.trim()) {
      switch (key) {
        case 'type':
          nextFilters.type =
            nextValue as AdminMessagingMessageType;
          break;

        case 'status':
          nextFilters.status =
            nextValue as AdminMessagingMessageStatus;
          break;

        case 'conversationPublicId':
          nextFilters.conversationPublicId = nextValue.trim();
          break;

        case 'senderPublicId':
          nextFilters.senderPublicId = nextValue.trim();
          break;

        case 'assetPublicId':
          nextFilters.assetPublicId = nextValue.trim();
          break;
      }
    } else {
      delete nextFilters[key];
    }

    onChange(nextFilters);
  }

  // ---------------------------------------------------------------------------
  // Render
  // ---------------------------------------------------------------------------

  return (
    <div
      className={cn(
        'grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-5',
        className,
      )}
    >
      {/* Conversation Public ID */}

      <div className="space-y-2">
        <label
          htmlFor="messaging-filter-conversation"
          className={labelClassName}
        >
          Conversation public ID
        </label>

        <input
          id="messaging-filter-conversation"
          type="text"
          value={value.conversationPublicId ?? ''}
          onChange={(event) =>
            updateFilter(
              'conversationPublicId',
              event.target.value,
            )
          }
          placeholder="Conversation ID"
          disabled={disabled}
          className={inputClassName}
        />
      </div>

      {/* Sender Public ID */}

      <div className="space-y-2">
        <label
          htmlFor="messaging-filter-sender"
          className={labelClassName}
        >
          Sender public ID
        </label>

        <input
          id="messaging-filter-sender"
          type="text"
          value={value.senderPublicId ?? ''}
          onChange={(event) =>
            updateFilter(
              'senderPublicId',
              event.target.value,
            )
          }
          placeholder="Sender ID"
          disabled={disabled}
          className={inputClassName}
        />
      </div>

      {/* Message Type */}

      <div className="space-y-2">
        <label
          htmlFor="messaging-filter-type"
          className={labelClassName}
        >
          Message type
        </label>

        <select
          id="messaging-filter-type"
          value={value.type ?? ''}
          onChange={(event) =>
            updateFilter('type', event.target.value)
          }
          disabled={disabled}
          className={inputClassName}
        >
          <option value="">All types</option>

          {Object.values(AdminMessagingMessageType).map((type) => (
            <option key={type} value={type}>
              {type.charAt(0) + type.slice(1).toLowerCase()}
            </option>
          ))}
        </select>
      </div>

      {/* Message Status */}

      <div className="space-y-2">
        <label
          htmlFor="messaging-filter-status"
          className={labelClassName}
        >
          Message status
        </label>

        <select
          id="messaging-filter-status"
          value={value.status ?? ''}
          onChange={(event) =>
            updateFilter('status', event.target.value)
          }
          disabled={disabled}
          className={inputClassName}
        >
          <option value="">All statuses</option>

          {Object.values(AdminMessagingMessageStatus).map((status) => (
            <option key={status} value={status}>
              {status.charAt(0) + status.slice(1).toLowerCase()}
            </option>
          ))}
        </select>
      </div>

      {/* Asset Public ID */}

      <div className="space-y-2">
        <label
          htmlFor="messaging-filter-asset"
          className={labelClassName}
        >
          Asset public ID
        </label>

        <input
          id="messaging-filter-asset"
          type="text"
          value={value.assetPublicId ?? ''}
          onChange={(event) =>
            updateFilter(
              'assetPublicId',
              event.target.value,
            )
          }
          placeholder="Asset ID"
          disabled={disabled}
          className={inputClassName}
        />
      </div>
    </div>
  );
}

export default MessagingMessageFilters;
