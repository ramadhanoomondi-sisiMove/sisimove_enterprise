
'use client';

// -----------------------------------------------------------------------------
// sisiMove — Admin Messaging Message Table Row
// -----------------------------------------------------------------------------
//
// Responsibilities:
// - Render one messaging message record.
// - Reuse shared Messaging presentation components.
// - Provide navigation to the message detail page.
// - Provide message lifecycle actions.
// - Forward operation callbacks to MessagingMessageActionsMenu.
// - Use canonical public identifiers.
// - Never expose internal database identifiers.
//
// -----------------------------------------------------------------------------

import Link from 'next/link';

import type {
  AdminMessagingMessage,
} from '@/features/admin/communications/messaging/models';

import {
  ADMIN_ROUTES,
} from '@/foundation/routing/admin-routes';

import {
  MessagingMessageActionsMenu,
} from '@/components/admin/communications/messaging/operations';

import {
  MessagingDate,
  MessagingMessageTypeBadge,
  MessagingPublicId,
  MessagingStatusBadge,
} from '../../shared';

// =============================================================================
// Types
// =============================================================================

export interface MessagingMessageTableRowProps {
  readonly message: AdminMessagingMessage;
  readonly onEdit?: (message: AdminMessagingMessage) => void;
  readonly onDelete?: (message: AdminMessagingMessage) => void;
  readonly onModerate?: (message: AdminMessagingMessage) => void;
}

// =============================================================================
// Messaging Message Table Row
// =============================================================================

export function MessagingMessageTableRow({
  message,
  onEdit,
  onDelete,
  onModerate,
}: MessagingMessageTableRowProps) {
  // ---------------------------------------------------------------------------
  // Content Preview
  // ---------------------------------------------------------------------------

  const contentPreview = message.isDeleted
    ? 'This message has been deleted.'
    : message.content?.trim() || 'No text content';

  // ---------------------------------------------------------------------------
  // Render
  // ---------------------------------------------------------------------------

  return (
    <tr className="border-b border-[var(--border-subtle)] last:border-0 hover:bg-[var(--background-subtle)]">

      {/* Message Identity */}

      <td className="px-4 py-4">
        <div className="min-w-0 space-y-2">
          <Link
            href={ADMIN_ROUTES.MESSAGING_MESSAGE(message.publicId)}
            className="text-sm font-semibold text-[var(--foreground)] transition-colors hover:text-[var(--brand)]"
          >
            View message
          </Link>

          <MessagingPublicId
            publicId={message.publicId}
          />
        </div>
      </td>

      {/* Message Content */}

      <td className="max-w-xs px-4 py-4">
        <div className="space-y-1">
          <p
            className="truncate text-sm text-[var(--foreground-secondary)]"
            title={contentPreview}
          >
            {contentPreview}
          </p>

          {message.hasAsset && message.assetPublicId && (
            <MessagingPublicId
              publicId={message.assetPublicId}
            />
          )}
        </div>
      </td>

      {/* Conversation Reference */}

      <td className="whitespace-nowrap px-4 py-4">
        <MessagingPublicId
          publicId={message.conversationPublicId}
        />
      </td>

      {/* Sender Reference */}

      <td className="whitespace-nowrap px-4 py-4">
        <MessagingPublicId
          publicId={message.senderPublicId}
        />
      </td>

      {/* Message Type */}

      <td className="whitespace-nowrap px-4 py-4">
        <MessagingMessageTypeBadge
          type={message.type}
        />
      </td>

      {/* Message Status */}

      <td className="whitespace-nowrap px-4 py-4">
        <MessagingStatusBadge
          status={message.status}
        />
      </td>

      {/* Sent Date */}

      <td className="whitespace-nowrap px-4 py-4 text-sm text-[var(--foreground-secondary)]">
        <MessagingDate
          value={message.sentAt}
          options={{
            dateStyle: 'medium',
            timeStyle: 'short',
          }}
        />
      </td>

      {/* Actions */}

      <td className="whitespace-nowrap px-4 py-4 text-right">
        <MessagingMessageActionsMenu
          message={message}
          onEdit={onEdit}
          onDelete={onDelete}
          onModerate={onModerate}
        />
      </td>

    </tr>
  );
}

export default MessagingMessageTableRow;
