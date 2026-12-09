
'use client';

// -----------------------------------------------------------------------------
// sisiMove — Admin Messaging Message Send Dialog
// -----------------------------------------------------------------------------
//
// Responsibilities:
// - Capture the message type.
// - Capture optional message content.
// - Capture an optional asset public ID.
// - Delegate message sending to the parent.
// - Support loading and disabled states.
// - Keep API and mutation logic outside the presentation component.
//
// -----------------------------------------------------------------------------

import {
  useState,
  type FormEvent,
} from 'react';

import {
  Button,
  Dialog,
} from '@/components/ui';

import {
  AdminMessagingMessageType,
} from '@/features/admin/communications/messaging/models/admin-messaging-message.enums';

// =============================================================================
// Types
// =============================================================================

export interface MessagingMessageSendPayload {
  readonly type: AdminMessagingMessageType;
  readonly content?: string;
  readonly assetPublicId?: string;
}

export interface MessagingMessageSendDialogProps {
  readonly open: boolean;
  readonly onOpenChange: (open: boolean) => void;
  readonly conversationPublicId: string;
  readonly onSend: (payload: MessagingMessageSendPayload) => void;
  readonly isSending?: boolean;
}

// =============================================================================
// Messaging Message Send Dialog
// =============================================================================

export function MessagingMessageSendDialog({
  open,
  onOpenChange,
  conversationPublicId,
  onSend,
  isSending = false,
}: MessagingMessageSendDialogProps) {
  // ---------------------------------------------------------------------------
  // State
  // ---------------------------------------------------------------------------

  const [type, setType] = useState<AdminMessagingMessageType>(
    AdminMessagingMessageType.TEXT,
  );

  const [content, setContent] = useState('');

  const [assetPublicId, setAssetPublicId] = useState('');

  // ---------------------------------------------------------------------------
  // Handlers
  // ---------------------------------------------------------------------------

  function handleOpenChange(nextOpen: boolean): void {
    if (!nextOpen && isSending) {
      return;
    }

    if (!nextOpen) {
      setType(AdminMessagingMessageType.TEXT);
      setContent('');
      setAssetPublicId('');
    }

    onOpenChange(nextOpen);
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>): void {
    event.preventDefault();

    if (isSending) {
      return;
    }

    const normalizedContent = content.trim();
    const normalizedAssetPublicId = assetPublicId.trim();

    onSend({
      type,
      ...(normalizedContent
        ? { content: normalizedContent }
        : {}),
      ...(normalizedAssetPublicId
        ? { assetPublicId: normalizedAssetPublicId }
        : {}),
    });
  }

  // ---------------------------------------------------------------------------
  // Render
  // ---------------------------------------------------------------------------

  return (
    <Dialog
      open={open}
      onOpenChange={handleOpenChange}
      title="Send message"
      description="Compose a message for this conversation."
      size="md"
      closeOnBackdropClick={!isSending}
      closeOnEscape={!isSending}
      showCloseButton={!isSending}
    >
      <form
        onSubmit={handleSubmit}
        className="space-y-5"
      >
        {/* Conversation Reference */}

        <div className="space-y-1">
          <p className="text-xs font-medium text-[var(--foreground-muted)]">
            Conversation public ID
          </p>

          <p className="break-all rounded-lg border border-[var(--border)] bg-[var(--background-subtle)] px-3 py-2 font-mono text-xs text-[var(--foreground)]">
            {conversationPublicId}
          </p>
        </div>

        {/* Message Type */}

        <div className="space-y-2">
          <label
            htmlFor="messaging-message-type"
            className="block text-sm font-medium text-[var(--foreground)]"
          >
            Message type
          </label>

          <select
            id="messaging-message-type"
            value={type}
            onChange={(event) =>
              setType(
                event.target.value as AdminMessagingMessageType,
              )
            }
            disabled={isSending}
            className="w-full rounded-lg border border-[var(--border)] bg-[var(--background)] px-3 py-2.5 text-sm text-[var(--foreground)] outline-none focus:border-[var(--primary)]"
          >
            <option value={AdminMessagingMessageType.TEXT}>
              Text
            </option>

            <option value={AdminMessagingMessageType.IMAGE}>
              Image
            </option>

            <option value={AdminMessagingMessageType.FILE}>
              File
            </option>

            <option value={AdminMessagingMessageType.SYSTEM}>
              System
            </option>
          </select>
        </div>

        {/* Message Content */}

        <div className="space-y-2">
          <label
            htmlFor="messaging-message-content"
            className="block text-sm font-medium text-[var(--foreground)]"
          >
            Message content
            <span className="ml-1 text-xs font-normal text-[var(--foreground-muted)]">
              (Optional)
            </span>
          </label>

          <textarea
            id="messaging-message-content"
            value={content}
            onChange={(event) =>
              setContent(event.target.value)
            }
            placeholder="Write your message..."
            rows={4}
            disabled={isSending}
            className="w-full resize-y rounded-lg border border-[var(--border)] bg-[var(--background)] px-3 py-2.5 text-sm text-[var(--foreground)] outline-none placeholder:text-[var(--foreground-muted)] focus:border-[var(--primary)]"
          />
        </div>

        {/* Asset Public ID */}

        <div className="space-y-2">
          <label
            htmlFor="messaging-message-asset"
            className="block text-sm font-medium text-[var(--foreground)]"
          >
            Asset public ID
            <span className="ml-1 text-xs font-normal text-[var(--foreground-muted)]">
              (Optional)
            </span>
          </label>

          <input
            id="messaging-message-asset"
            type="text"
            value={assetPublicId}
            onChange={(event) =>
              setAssetPublicId(event.target.value)
            }
            placeholder="Enter asset public ID"
            disabled={isSending}
            className="w-full rounded-lg border border-[var(--border)] bg-[var(--background)] px-3 py-2.5 text-sm text-[var(--foreground)] outline-none placeholder:text-[var(--foreground-muted)] focus:border-[var(--primary)]"
          />
        </div>

        {/* Actions */}

        <div className="flex justify-end gap-2 border-t border-[var(--border)] pt-4">
          <Button
            type="button"
            size="md"
            variant="outline"
            onClick={() => handleOpenChange(false)}
            disabled={isSending}
          >
            Cancel
          </Button>

          <Button
            type="submit"
            size="md"
            variant="primary"
            loading={isSending}
          >
            Send message
          </Button>
        </div>
      </form>
    </Dialog>
  );
}
