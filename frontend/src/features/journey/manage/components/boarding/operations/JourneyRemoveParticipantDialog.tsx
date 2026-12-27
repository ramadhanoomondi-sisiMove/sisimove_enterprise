
'use client';

import type { ReactNode } from 'react';
import { Button, Dialog } from '@/components/ui';

export interface JourneyRemoveParticipantDialogProps {
  readonly open: boolean;
  readonly onOpenChange: (open: boolean) => void;
  readonly onConfirm: () => void | Promise<void>;
  readonly participantPublicId: string;
  readonly participantLabel?: string;
  readonly isSubmitting?: boolean;
  readonly error?: string | null;
  readonly description?: ReactNode;
}

export function JourneyRemoveParticipantDialog({
  open,
  onOpenChange,
  onConfirm,
  participantPublicId,
  participantLabel,
  isSubmitting = false,
  error,
  description,
}: JourneyRemoveParticipantDialogProps) {
  const handleConfirm = () => {
    if (isSubmitting || !participantPublicId.trim()) {
      return;
    }

    void onConfirm();
  };

  return (
    <Dialog
      open={open}
      onOpenChange={onOpenChange}
      title="Remove participant"
      description="Confirm that this participant should be removed from boarding."
      size="sm"
      closeOnEscape={!isSubmitting}
      closeOnBackdropClick={!isSubmitting}
    >
      <div className="space-y-4">
        <div className="rounded-lg border border-[var(--border)] bg-[var(--background-muted)] p-3">
          <p className="text-sm font-medium text-[var(--foreground)]">
            Participant
          </p>

          <p className="mt-1 break-all text-sm text-[var(--foreground-secondary)]">
            {participantLabel?.trim() || participantPublicId}
          </p>
        </div>

        {description ? (
          <div className="text-sm text-[var(--foreground-secondary)]">
            {description}
          </div>
        ) : null}

        <div
          role="alert"
          className="rounded-lg border border-[var(--danger)]/30 bg-[var(--danger-soft)] p-3 text-sm text-[var(--danger)]"
        >
          Removing a participant records their removal from this boarding
          process. Make sure this is the intended participant before
          continuing.
        </div>

        {error ? (
          <p
            role="alert"
            className="text-sm text-[var(--danger)]"
          >
            {error}
          </p>
        ) : null}

        <div className="flex justify-end gap-2">
          <Button
            variant="outline"
            onClick={() => onOpenChange(false)}
            disabled={isSubmitting}
          >
            Cancel
          </Button>

          <Button
            variant="primary"
            onClick={handleConfirm}
            loading={isSubmitting}
            disabled={!participantPublicId.trim()}
          >
            Remove Participant
          </Button>
        </div>
      </div>
    </Dialog>
  );
}

export default JourneyRemoveParticipantDialog;