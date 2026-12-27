
'use client';

// -----------------------------------------------------------------------------
// Path:
// src/features/provider/journey-management/components/boarding/operations/JourneyBoardPassengerDialog.tsx
//
// sisiMove — Board Passenger Dialog
//
// Responsibilities:
// - confirm that a selected passenger has boarded;
// - identify the participant being confirmed;
// - expose submitting and error states;
// - delegate the boarding operation to the parent;
// - remain independent of API and permission implementations.
// -----------------------------------------------------------------------------

import type { ReactNode } from 'react';

import { Button, Dialog } from '@/components/ui';

// =============================================================================
// Props
// =============================================================================

export interface JourneyBoardPassengerDialogProps {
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

export function JourneyBoardPassengerDialog({
  open,
  onOpenChange,
  onConfirm,
  participantPublicId,
  participantLabel,
  isSubmitting = false,
  error = null,
  description,
}: JourneyBoardPassengerDialogProps) {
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
    if (isSubmitting && !nextOpen) {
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
      title="Confirm passenger boarding"
      description="Confirm that the selected passenger has boarded the journey."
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
            disabled={!normalizedParticipantPublicId}
          >
            Confirm Boarding
          </Button>
        </div>
      }
    >
      <div className="space-y-4">
        {/* Participant Identity */}

        <div className="rounded-lg border border-[var(--border)] bg-[var(--background-muted)] p-3">
          <p className="text-xs font-medium text-[var(--foreground-muted)]">
            Passenger
          </p>

          <p className="mt-1 break-all text-sm font-medium text-[var(--foreground)]">
            {displayLabel || 'No passenger selected'}
          </p>
        </div>

        {/* Optional Context */}

        {description ? (
          <div className="text-sm leading-6 text-[var(--foreground-secondary)]">
            {description}
          </div>
        ) : null}

        {/* Confirmation Notice */}

        <div className="rounded-lg border border-[var(--border)] bg-[var(--background-muted)] p-3">
          <p className="text-sm leading-6 text-[var(--foreground-secondary)]">
            Confirm only after verifying that this passenger is physically
            present and has boarded. The boarding status will be recorded
            for this participant.
          </p>
        </div>

        {/* Error State */}

        {error ? (
          <div
            role="alert"
            aria-live="polite"
            className="rounded-lg border border-[var(--danger)]/30 bg-[var(--danger-soft)] p-3 text-sm text-[var(--danger)]"
          >
            {error}
          </div>
        ) : null}
      </div>
    </Dialog>
  );
}

export default JourneyBoardPassengerDialog;
