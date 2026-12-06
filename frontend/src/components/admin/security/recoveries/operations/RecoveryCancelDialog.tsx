
'use client';

// -----------------------------------------------------------------------------
// sisiMove — Recovery Cancel Dialog
// -----------------------------------------------------------------------------
//
// Responsibilities:
// - Confirm that an administrator intends to cancel a recovery.
// - Clearly communicate that cancellation is a terminal operation.
// - Delegate cancellation to the parent component.
// - Prevent dismissal while the operation is submitting.
//
// The backend remains responsible for validating recovery eligibility.
//
// -----------------------------------------------------------------------------

import {
  RecoveryOperationConfirmation,
} from './RecoveryOperationConfirmation';

// -----------------------------------------------------------------------------
// Types
// -----------------------------------------------------------------------------

export interface RecoveryCancelDialogProps {
  open: boolean;
  isSubmitting?: boolean;
  onConfirm: () => void;
  onCancel: () => void;
}

// -----------------------------------------------------------------------------
// Recovery Cancel Dialog
// -----------------------------------------------------------------------------

export function RecoveryCancelDialog({
  open,
  isSubmitting = false,
  onConfirm,
  onCancel,
}: RecoveryCancelDialogProps) {
  return (
    <RecoveryOperationConfirmation
      open={open}
      title="Cancel recovery"
      description="Are you sure you want to cancel this recovery request?"
      confirmLabel="Cancel recovery"
      tone="danger"
      isLoading={isSubmitting}
      onConfirm={onConfirm}
      onCancel={onCancel}
    >
      <div className="rounded-[var(--radius-md)] border border-[var(--danger)]/20 bg-[var(--danger-soft)] p-4">
        <p className="text-sm font-medium text-[var(--foreground)]">
          This action is terminal
        </p>

        <p className="mt-1 text-sm leading-5 text-[var(--foreground-muted)]">
          Once cancellation is accepted, this recovery request
          cannot be continued. You may need to create a new
          recovery request if recovery is still required.
        </p>
      </div>
    </RecoveryOperationConfirmation>
  );
}
