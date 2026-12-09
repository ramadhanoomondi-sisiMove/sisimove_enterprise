
'use client';

// -----------------------------------------------------------------------------
// sisiMove — Messaging Conversation Table
// -----------------------------------------------------------------------------

import type {
  AdminMessagingConversation,
} from '@/features/admin/communications/messaging/models';

import {
  MessagingConversationTableRow,
} from './MessagingConversationTableRow';

// =============================================================================
// Types
// =============================================================================

export interface MessagingConversationTableProps {
  readonly conversations: readonly AdminMessagingConversation[];
  readonly onClose?: (
    conversation: AdminMessagingConversation,
  ) => void;
}

// =============================================================================
// Messaging Conversation Table
// =============================================================================

export function MessagingConversationTable({
  conversations,
  onClose,
}: MessagingConversationTableProps) {
  return (
    <div className="overflow-x-auto rounded-[var(--radius-lg)] border border-[var(--border)] bg-[var(--surface)]">
      <table className="w-full min-w-[1000px] border-collapse text-left">

        <thead className="bg-[var(--background-subtle)]">
          <tr className="border-b border-[var(--border)]">
            <th scope="col" className="px-4 py-3 text-xs font-semibold uppercase tracking-wide text-[var(--foreground-muted)]">
              Conversation ID
            </th>

            <th scope="col" className="px-4 py-3 text-xs font-semibold uppercase tracking-wide text-[var(--foreground-muted)]">
              Type
            </th>

            <th scope="col" className="px-4 py-3 text-xs font-semibold uppercase tracking-wide text-[var(--foreground-muted)]">
              Journey ID
            </th>

            <th scope="col" className="px-4 py-3 text-xs font-semibold uppercase tracking-wide text-[var(--foreground-muted)]">
              Participants
            </th>

            <th scope="col" className="px-4 py-3 text-xs font-semibold uppercase tracking-wide text-[var(--foreground-muted)]">
              Messages
            </th>

            <th scope="col" className="px-4 py-3 text-xs font-semibold uppercase tracking-wide text-[var(--foreground-muted)]">
              Status
            </th>

            <th scope="col" className="px-4 py-3 text-xs font-semibold uppercase tracking-wide text-[var(--foreground-muted)]">
              Last message
            </th>

            <th scope="col" className="px-4 py-3 text-right text-xs font-semibold uppercase tracking-wide text-[var(--foreground-muted)]">
              Actions
            </th>
          </tr>
        </thead>

        <tbody className="divide-y divide-[var(--border-subtle)]">
          {conversations.map((conversation) => (
            <MessagingConversationTableRow
              key={conversation.publicId}
              conversation={conversation}
              onClose={onClose}
            />
          ))}
        </tbody>

      </table>
    </div>
  );
}
