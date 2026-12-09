
'use client';

// -----------------------------------------------------------------------------
// sisiMove — Messaging Conversation Table Row
// -----------------------------------------------------------------------------
//
// Responsibilities:
// - Render one messaging conversation record.
// - Reuse shared Messaging presentation components.
// - Provide navigation to the conversation detail page.
// - Provide conversation lifecycle actions.
// - Use the canonical conversation public ID.
// - Never expose internal database identifiers.
//
// -----------------------------------------------------------------------------

import Link from 'next/link';

import type {
  AdminMessagingConversation,
} from '@/features/admin/communications/messaging/models';

import {
  ADMIN_ROUTES,
} from '@/foundation/routing/admin-routes';

import {
  MessagingConversationActionsMenu,
} from '../../operations';

import {
  MessagingConversationTypeBadge,
  MessagingDate,
  MessagingPublicId,
  MessagingStatusBadge,
} from '../../shared';

// =============================================================================
// Types
// =============================================================================

export interface MessagingConversationTableRowProps {
  readonly conversation: AdminMessagingConversation;
  readonly onClose?: (
    conversation: AdminMessagingConversation,
  ) => void;
}

// =============================================================================
// Messaging Conversation Table Row
// =============================================================================

export function MessagingConversationTableRow({
  conversation,
  onClose,
}: MessagingConversationTableRowProps) {
  return (
    <tr className="border-b border-[var(--border-subtle)] last:border-0 hover:bg-[var(--background-subtle)]">

      {/* ----------------------------------------------------------------- */}
      {/* Conversation Identity                                              */}
      {/* ----------------------------------------------------------------- */}

      <td className="px-4 py-4">
        <div className="min-w-0 space-y-2">
          <Link
            href={ADMIN_ROUTES.MESSAGING_CONVERSATION(
              conversation.publicId,
            )}
            className="text-left text-sm font-semibold text-[var(--foreground)] transition-colors hover:text-[var(--brand)]"
          >
            View conversation
          </Link>

          <MessagingPublicId
            publicId={conversation.publicId}
          />
        </div>
      </td>

      {/* ----------------------------------------------------------------- */}
      {/* Conversation Type                                                  */}
      {/* ----------------------------------------------------------------- */}

      <td className="whitespace-nowrap px-4 py-4">
        <MessagingConversationTypeBadge
          type={conversation.type}
        />
      </td>

      {/* ----------------------------------------------------------------- */}
      {/* Journey Reference                                                  */}
      {/* ----------------------------------------------------------------- */}

      <td className="whitespace-nowrap px-4 py-4">
        <MessagingPublicId
          publicId={conversation.journeyPublicId}
        />
      </td>

      {/* ----------------------------------------------------------------- */}
      {/* Participants                                                       */}
      {/* ----------------------------------------------------------------- */}

      <td className="whitespace-nowrap px-4 py-4 text-sm text-[var(--foreground-secondary)]">
        {conversation.participantCount.toLocaleString()}
      </td>

      {/* ----------------------------------------------------------------- */}
      {/* Messages                                                           */}
      {/* ----------------------------------------------------------------- */}

      <td className="whitespace-nowrap px-4 py-4 text-sm text-[var(--foreground-secondary)]">
        {conversation.messageCount.toLocaleString()}
      </td>

      {/* ----------------------------------------------------------------- */}
      {/* Lifecycle Status                                                   */}
      {/* ----------------------------------------------------------------- */}

      <td className="whitespace-nowrap px-4 py-4">
        <MessagingStatusBadge
          status={conversation.status}
        />
      </td>

      {/* ----------------------------------------------------------------- */}
      {/* Last Message                                                       */}
      {/* ----------------------------------------------------------------- */}

      <td className="whitespace-nowrap px-4 py-4 text-sm text-[var(--foreground-secondary)]">
        <MessagingDate
          value={conversation.lastMessageAt}
          options={{
            dateStyle: 'medium',
            timeStyle: 'short',
          }}
        />
      </td>

      {/* ----------------------------------------------------------------- */}
      {/* Actions                                                            */}
      {/* ----------------------------------------------------------------- */}

      <td className="whitespace-nowrap px-4 py-4 text-right">
        <MessagingConversationActionsMenu
          conversation={conversation}
          onClose={onClose}
        />
      </td>
    </tr>
  );
}

export default MessagingConversationTableRow;
