
'use client';

import type { ReactNode } from 'react';

import { Button, Dialog } from '@/components/ui';

// =============================================================================
// Props
// =============================================================================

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

// =============================================================================
// Component
// =============================================================================

export function JourneyRemoveParticipantDialog({
  open,
  onOpenChange,
  onConfirm,
  participantPublicId,
  participantLabel,
  isSubmitting = false,
  error = null,
  description,
}: JourneyRemoveParticipantDialogProps) {
  // ---------------------------------------------------------------------------
  // Derived State
  // ---------------------------------------------------------------------------

  const normalizedParticipantPublicId = participantPublicId.trim();

  const displayLabel =
    participantLabel?.trim() || normalizedParticipantPublicId;

  const canConfirm =
    normalizedParticipantPublicId.length > 0 && !isSubmitting;

  // ---------------------------------------------------------------------------
  // Handlers
  // ---------------------------------------------------------------------------

  const handleOpenChange = (nextOpen: boolean) => {
    if (isSubmitting) {
      return;
    }

    onOpenChange(nextOpen);
  };

  const handleConfirm = () => {
    if (!canConfirm) {
      return;
    }

    void onConfirm();
  };

  // ---------------------------------------------------------------------------
  // Render
  // ---------------------------------------------------------------------------

  return (
    <Dialog
      open={open}
      onOpenChange={handleOpenChange}
      title="Remove participant"
      description="Confirm that this participant should be removed from boarding."
      size="sm"
      closeOnEscape={!isSubmitting}
      closeOnBackdropClick={!isSubmitting}
      footer={
        <div className="flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
          <Button
            variant="outline"
            onClick={() => handleOpenChange(false)}
            disabled={isSubmitting}
          >
            Cancel
          </Button>

          <Button
            variant="primary"
            onClick={handleConfirm}
            loading={isSubmitting}
            disabled={!canConfirm}
          >
            Remove Participant
          </Button>
        </div>
      }
    >
      <div className="space-y-4">
        {/* Participant Identity */}

        <div className="rounded-lg border border-[var(--border)] bg-[var(--surface-muted)] p-3">
          <p className="text-sm font-medium text-[var(--foreground)]">
            Participant
          </p>

          <p className="mt-1 break-all text-sm text-[var(--foreground-secondary)]">
            {displayLabel || 'No participant selected'}
          </p>
        </div>

        {/* Optional Context */}

        {description ? (
          <div className="text-sm leading-6 text-[var(--foreground-secondary)]">
            {description}
          </div>
        ) : null}

        {/* Confirmation Notice */}

        <div
          role="alert"
          className="rounded-lg border border-[var(--danger)]/30 bg-[var(--danger-soft)] p-3 text-sm text-[var(--danger)]"
        >
          Removing a participant records their removal from this boarding
          process. Make sure this is the intended participant before
          continuing.
        </div>

        {/* Error State */}

        {error ? (
          <p
            role="alert"
            aria-live="polite"
            className="text-sm text-[var(--danger)]"
          >
            {error}
          </p>
        ) : null}
      </div>
    </Dialog>
  );
}

export default JourneyRemoveParticipantDialog;
