
'use client';

// -----------------------------------------------------------------------------
// sisiMove — Admin Messaging Conversation Close Dialog
// -----------------------------------------------------------------------------
//
// Responsibilities:
// - Confirm the closure of a messaging conversation.
// - Display the conversation public ID.
// - Delegate the close operation to the parent.
// - Support loading and disabled states.
// - Keep API and mutation logic outside the presentation component.
//
// -----------------------------------------------------------------------------

import {
  MessagingOperationConfirmation,
} from './MessagingOperationConfirmation';

// =============================================================================
// Types
// =============================================================================

export interface MessagingConversationCloseDialogProps {
  readonly open: boolean;
  readonly onOpenChange: (open: boolean) => void;
  readonly conversationPublicId: string;
  readonly onConfirm: () => void | Promise<void>;
  readonly isClosing?: boolean;
}

// =============================================================================
// Messaging Conversation Close Dialog
// =============================================================================

export function MessagingConversationCloseDialog({
  open,
  onOpenChange,
  conversationPublicId,
  onConfirm,
  isClosing = false,
}: MessagingConversationCloseDialogProps) {
  return (
    <MessagingOperationConfirmation
      open={open}
      onOpenChange={onOpenChange}
      title="Close conversation"
      description="Are you sure you want to close this messaging conversation?"
      confirmLabel="Close conversation"
      cancelLabel="Cancel"
      confirmVariant="danger"
      isConfirming={isClosing}
      onConfirm={onConfirm}
    >
      <div className="space-y-2">
        <p>
          You are about to close conversation:
        </p>

        <p className="break-all rounded-lg border border-[var(--border)] bg-[var(--background-subtle)] px-3 py-2 font-mono text-xs text-[var(--foreground)]">
          {conversationPublicId}
        </p>

        <p>
          Once closed, the conversation will no longer be available for
          receiving messages.
        </p>
      </div>
    </MessagingOperationConfirmation>
  );
}
