
'use client';

// -----------------------------------------------------------------------------
// sisiMove — Admin Messaging Participant Leave Dialog
// -----------------------------------------------------------------------------
//
// Responsibilities:
// - Confirm a participant's decision to leave a conversation.
// - Display the conversation and participant public IDs.
// - Delegate the leave operation to the parent.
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

export interface MessagingParticipantLeaveDialogProps {
  readonly open: boolean;
  readonly onOpenChange: (open: boolean) => void;
  readonly conversationPublicId: string;
  readonly participantPublicId: string;
  readonly onConfirm: () => void | Promise<void>;
  readonly isLeaving?: boolean;
}

// =============================================================================
// Messaging Participant Leave Dialog
// =============================================================================

export function MessagingParticipantLeaveDialog({
  open,
  onOpenChange,
  conversationPublicId,
  participantPublicId,
  onConfirm,
  isLeaving = false,
}: MessagingParticipantLeaveDialogProps) {
  return (
    <MessagingOperationConfirmation
      open={open}
      onOpenChange={onOpenChange}
      title="Leave conversation"
      description="Are you sure you want to leave this messaging conversation?"
      confirmLabel="Leave conversation"
      cancelLabel="Cancel"
      confirmVariant="danger"
      isConfirming={isLeaving}
      onConfirm={onConfirm}
    >
      <div className="space-y-3">
        <div className="space-y-1">
          <p className="text-xs font-medium text-[var(--foreground-muted)]">
            Conversation public ID
          </p>

          <p className="break-all rounded-lg border border-[var(--border)] bg-[var(--background-subtle)] px-3 py-2 font-mono text-xs text-[var(--foreground)]">
            {conversationPublicId}
          </p>
        </div>

        <div className="space-y-1">
          <p className="text-xs font-medium text-[var(--foreground-muted)]">
            Participant public ID
          </p>

          <p className="break-all rounded-lg border border-[var(--border)] bg-[var(--background-subtle)] px-3 py-2 font-mono text-xs text-[var(--foreground)]">
            {participantPublicId}
          </p>
        </div>

        <p>
          The participant will leave this conversation and may no longer
          participate in it.
        </p>
      </div>
    </MessagingOperationConfirmation>
  );
}
