
'use client';

// -----------------------------------------------------------------------------
// sisiMove — Admin Messaging Message Delete Dialog
// -----------------------------------------------------------------------------
//
// Responsibilities:
// - Confirm deletion of a messaging message.
// - Display the message public ID.
// - Delegate deletion to the parent.
// - Support loading states.
// - Keep API and mutation logic outside the presentation component.
//
// -----------------------------------------------------------------------------

import {
  MessagingOperationConfirmation,
} from './MessagingOperationConfirmation';

// =============================================================================
// Types
// =============================================================================

export interface MessagingMessageDeleteDialogProps {
  readonly open: boolean;
  readonly onOpenChange: (open: boolean) => void;
  readonly messagePublicId: string;
  readonly onConfirm: () => void | Promise<void>;
  readonly isDeleting?: boolean;
}

// =============================================================================
// Messaging Message Delete Dialog
// =============================================================================

export function MessagingMessageDeleteDialog({
  open,
  onOpenChange,
  messagePublicId,
  onConfirm,
  isDeleting = false,
}: MessagingMessageDeleteDialogProps) {
  return (
    <MessagingOperationConfirmation
      open={open}
      onOpenChange={onOpenChange}
      title="Delete message"
      description="Are you sure you want to delete this message?"
      confirmLabel="Delete message"
      cancelLabel="Cancel"
      confirmVariant="danger"
      isConfirming={isDeleting}
      onConfirm={onConfirm}
    >
      <div className="space-y-2">
        <p>
          You are about to delete message:
        </p>

        <p className="break-all rounded-lg border border-[var(--border)] bg-[var(--background-subtle)] px-3 py-2 font-mono text-xs text-[var(--foreground)]">
          {messagePublicId}
        </p>

        <p>
          This action will remove the message from normal conversation
          visibility. It cannot be undone from this dialog.
        </p>
      </div>
    </MessagingOperationConfirmation>
  );
}
