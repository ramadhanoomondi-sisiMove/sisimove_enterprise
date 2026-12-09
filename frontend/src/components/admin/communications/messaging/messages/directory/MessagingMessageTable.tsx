
'use client';

// -----------------------------------------------------------------------------
// sisiMove — Admin Messaging Message Table
// -----------------------------------------------------------------------------
//
// Responsibilities:
// - Display messaging message directory records.
// - Present consistent column headings.
// - Delegate individual row rendering to MessagingMessageTableRow.
// - Forward message operation callbacks to individual rows.
// - Keep internal database identifiers out of the directory.
//
// -----------------------------------------------------------------------------

import type {
  AdminMessagingMessage,
} from '@/features/admin/communications/messaging/models';

import {
  MessagingMessageTableRow,
} from './MessagingMessageTableRow';

// =============================================================================
// Types
// =============================================================================

export interface MessagingMessageTableProps {
  readonly messages: readonly AdminMessagingMessage[];
  readonly onEdit?: (message: AdminMessagingMessage) => void;
  readonly onDelete?: (message: AdminMessagingMessage) => void;
  readonly onModerate?: (message: AdminMessagingMessage) => void;
}

// =============================================================================
// Messaging Message Table
// =============================================================================

export function MessagingMessageTable({
  messages,
  onEdit,
  onDelete,
  onModerate,
}: MessagingMessageTableProps) {
  return (
    <div className="overflow-x-auto rounded-[var(--radius-lg)] border border-[var(--border)] bg-[var(--surface)]">
      <table className="w-full min-w-[1100px] border-collapse text-left">

        {/* Table Header */}

        <thead className="bg-[var(--background-subtle)]">
          <tr className="border-b border-[var(--border)]">

            <th
              scope="col"
              className="px-4 py-3 text-xs font-semibold uppercase tracking-wide text-[var(--foreground-muted)]"
            >
              Message ID
            </th>

            <th
              scope="col"
              className="px-4 py-3 text-xs font-semibold uppercase tracking-wide text-[var(--foreground-muted)]"
            >
              Content
            </th>

            <th
              scope="col"
              className="px-4 py-3 text-xs font-semibold uppercase tracking-wide text-[var(--foreground-muted)]"
            >
              Conversation
            </th>

            <th
              scope="col"
              className="px-4 py-3 text-xs font-semibold uppercase tracking-wide text-[var(--foreground-muted)]"
            >
              Sender
            </th>

            <th
              scope="col"
              className="px-4 py-3 text-xs font-semibold uppercase tracking-wide text-[var(--foreground-muted)]"
            >
              Type
            </th>

            <th
              scope="col"
              className="px-4 py-3 text-xs font-semibold uppercase tracking-wide text-[var(--foreground-muted)]"
            >
              Status
            </th>

            <th
              scope="col"
              className="px-4 py-3 text-xs font-semibold uppercase tracking-wide text-[var(--foreground-muted)]"
            >
              Sent at
            </th>

            <th
              scope="col"
              className="px-4 py-3 text-right text-xs font-semibold uppercase tracking-wide text-[var(--foreground-muted)]"
            >
              Actions
            </th>

          </tr>
        </thead>

        {/* Table Body */}

        <tbody className="divide-y divide-[var(--border-subtle)]">
          {messages.map((message) => (
            <MessagingMessageTableRow
              key={message.publicId}
              message={message}
              onEdit={onEdit}
              onDelete={onDelete}
              onModerate={onModerate}
            />
          ))}
        </tbody>

      </table>
    </div>
  );
}

export default MessagingMessageTable;
