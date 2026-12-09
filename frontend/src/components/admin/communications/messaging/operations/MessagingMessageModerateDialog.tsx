
'use client';

// -----------------------------------------------------------------------------
// sisiMove — Admin Messaging Message Moderate Dialog
// -----------------------------------------------------------------------------
//
// Responsibilities:
// - Confirm moderation of a messaging message.
// - Display the message public ID.
// - Delegate moderation to the parent.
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

export interface MessagingMessageModerateDialogProps {
  readonly open: boolean;
  readonly onOpenChange: (open: boolean) => void;
  readonly messagePublicId: string;
  readonly onConfirm: () => void | Promise<void>;
  readonly isModerating?: boolean;
}

// =============================================================================
// Messaging Message Moderate Dialog
// =============================================================================

export function MessagingMessageModerateDialog({
  open,
  onOpenChange,
  messagePublicId,
  onConfirm,
  isModerating = false,
}: MessagingMessageModerateDialogProps) {
  return (
    <MessagingOperationConfirmation
      open={open}
      onOpenChange={onOpenChange}
      title="Moderate message"
      description="Are you sure you want to moderate this message?"
      confirmLabel="Moderate message"
      cancelLabel="Cancel"
      confirmVariant="danger"
      isConfirming={isModerating}
      onConfirm={onConfirm}
    >
      <div className="space-y-2">
        <p>
          You are about to moderate message:
        </p>

        <p className="break-all rounded-lg border border-[var(--border)] bg-[var(--background-subtle)] px-3 py-2 font-mono text-xs text-[var(--foreground)]">
          {messagePublicId}
        </p>

        <p>
          The message will be marked as moderated and may no longer be
          available in normal conversation views.
        </p>
      </div>
    </MessagingOperationConfirmation>
  );
}
