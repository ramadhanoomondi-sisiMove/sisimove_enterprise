
'use client';

// -----------------------------------------------------------------------------
// sisiMove — Recovery Complete Dialog
// -----------------------------------------------------------------------------
//
// Responsibilities:
// - Confirm that an administrator intends to complete a recovery.
// - Delegate the completion operation to the parent.
// - Prevent accidental dismissal while the operation is submitting.
//
// The backend remains responsible for validating whether the recovery
// is eligible for completion.
//
// -----------------------------------------------------------------------------

import {
  RecoveryOperationConfirmation,
} from './RecoveryOperationConfirmation';

// -----------------------------------------------------------------------------
// Types
// -----------------------------------------------------------------------------

export interface RecoveryCompleteDialogProps {
  open: boolean;
  isSubmitting?: boolean;
  onConfirm: () => void;
  onCancel: () => void;
}

// -----------------------------------------------------------------------------
// Recovery Complete Dialog
// -----------------------------------------------------------------------------

export function RecoveryCompleteDialog({
  open,
  isSubmitting = false,
  onConfirm,
  onCancel,
}: RecoveryCompleteDialogProps) {
  return (
    <RecoveryOperationConfirmation
      open={open}
      title="Complete recovery"
      description="Confirm that this recovery request should be marked as completed."
      confirmLabel="Complete recovery"
      tone="success"
      isLoading={isSubmitting}
      onConfirm={onConfirm}
      onCancel={onCancel}
    >
      <div className="rounded-[var(--radius-md)] border border-[var(--border-subtle)] bg-[var(--background-subtle)] p-4">
        <p className="text-sm font-medium text-[var(--foreground)]">
          Confirm completion
        </p>

        <p className="mt-1 text-sm leading-5 text-[var(--foreground-muted)]">
          The recovery will be submitted for completion. The backend
          will validate the request and determine whether the
          recovery can be completed.
        </p>
      </div>
    </RecoveryOperationConfirmation>
  );
}
