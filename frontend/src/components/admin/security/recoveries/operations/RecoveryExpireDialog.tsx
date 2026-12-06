
'use client';

// -----------------------------------------------------------------------------
// sisiMove — Recovery Expire Dialog
// -----------------------------------------------------------------------------
//
// Responsibilities:
// - Confirm an expiry evaluation for a recovery request.
// - Allow the parent to provide the evaluation reference date.
// - Keep expiry evaluation separate from the recovery's expiresAt value.
// - Delegate the operation to the parent component.
//
// IMPORTANT:
// referenceDate is the timestamp at which the backend evaluates expiry.
// It does not modify the recovery's configured expiresAt timestamp.
//
// -----------------------------------------------------------------------------

import {
  RecoveryOperationConfirmation,
} from './RecoveryOperationConfirmation';

// -----------------------------------------------------------------------------
// Types
// -----------------------------------------------------------------------------

export interface RecoveryExpireDialogProps {
  open: boolean;
  isSubmitting?: boolean;
  referenceDate: string;
  onConfirm: () => void;
  onCancel: () => void;
}

// -----------------------------------------------------------------------------
// Helpers
// -----------------------------------------------------------------------------

function formatReferenceDate(value: string): string {
  if (!value.trim()) return 'Not specified';

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return 'Invalid reference date';
  }

  return new Intl.DateTimeFormat('en-KE', {
    dateStyle: 'medium',
    timeStyle: 'short',
    timeZone: 'Africa/Nairobi',
  }).format(date);
}

// -----------------------------------------------------------------------------
// Recovery Expire Dialog
// -----------------------------------------------------------------------------

export function RecoveryExpireDialog({
  open,
  isSubmitting = false,
  referenceDate,
  onConfirm,
  onCancel,
}: RecoveryExpireDialogProps) {
  return (
    <RecoveryOperationConfirmation
      open={open}
      title="Evaluate recovery expiry"
      description="Confirm that this recovery should undergo an expiry evaluation."
      confirmLabel="Evaluate expiry"
      tone="warning"
      isLoading={isSubmitting}
      onConfirm={onConfirm}
      onCancel={onCancel}
    >
      <div className="rounded-[var(--radius-md)] border border-[var(--border-subtle)] bg-[var(--background-subtle)] p-4">
        <p className="text-sm font-medium text-[var(--foreground)]">
          Evaluation reference date
        </p>

        <p className="mt-1 text-sm font-semibold text-[var(--foreground)]">
          {formatReferenceDate(referenceDate)}
        </p>

        <p className="mt-2 text-sm leading-5 text-[var(--foreground-muted)]">
          The backend will use this timestamp to evaluate whether
          the recovery has expired. This operation does not change
          the originally configured expiry date.
        </p>
      </div>
    </RecoveryOperationConfirmation>
  );
}
