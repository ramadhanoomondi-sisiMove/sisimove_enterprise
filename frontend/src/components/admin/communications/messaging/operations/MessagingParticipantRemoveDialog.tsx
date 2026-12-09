
'use client';

// -----------------------------------------------------------------------------
// sisiMove — Admin Messaging Participant Remove Dialog
// -----------------------------------------------------------------------------
//
// Responsibilities:
// - Confirm removal of a conversation participant.
// - Display the participant public ID.
// - Delegate participant removal to the parent.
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

export interface MessagingParticipantRemoveDialogProps {
  readonly open: boolean;
  readonly onOpenChange: (open: boolean) => void;
  readonly participantPublicId: string;
  readonly onConfirm: () => void | Promise<void>;
  readonly isRemoving?: boolean;
}

// =============================================================================
// Messaging Participant Remove Dialog
// =============================================================================

export function MessagingParticipantRemoveDialog({
  open,
  onOpenChange,
  participantPublicId,
  onConfirm,
  isRemoving = false,
}: MessagingParticipantRemoveDialogProps) {
  return (
    <MessagingOperationConfirmation
      open={open}
      onOpenChange={onOpenChange}
      title="Remove participant"
      description="Are you sure you want to remove this participant from the conversation?"
      confirmLabel="Remove participant"
      cancelLabel="Cancel"
      confirmVariant="danger"
      isConfirming={isRemoving}
      onConfirm={onConfirm}
    >
      <div className="space-y-2">
        <p>
          You are about to remove participant:
        </p>

        <p className="break-all rounded-lg border border-[var(--border)] bg-[var(--background-subtle)] px-3 py-2 font-mono text-xs text-[var(--foreground)]">
          {participantPublicId}
        </p>

        <p>
          The participant will no longer be able to participate in this
          conversation.
        </p>
      </div>
    </MessagingOperationConfirmation>
  );
}
