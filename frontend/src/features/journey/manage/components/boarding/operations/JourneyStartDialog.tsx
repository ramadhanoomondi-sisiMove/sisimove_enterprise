
'use client';

import type { ReactNode } from 'react';

import { Button, Dialog } from '@/components/ui';

// =============================================================================
// Props
// =============================================================================

export interface JourneyStartDialogProps {
  readonly open: boolean;
  readonly onOpenChange: (open: boolean) => void;
  readonly onConfirm: () => void | Promise<void>;

  readonly isSubmitting?: boolean;
  readonly error?: string | null;

  readonly description?: ReactNode;

  readonly boardedParticipantsCount?: number;
  readonly expectedParticipantsCount?: number;
}

// =============================================================================
// Component
// =============================================================================

export function JourneyStartDialog({
  open,
  onOpenChange,
  onConfirm,
  isSubmitting = false,
  error = null,
  description,
  boardedParticipantsCount,
  expectedParticipantsCount,
}: JourneyStartDialogProps) {
  // ---------------------------------------------------------------------------
  // Derived State
  // ---------------------------------------------------------------------------

  const hasParticipantCounts =
    typeof boardedParticipantsCount === 'number' &&
    typeof expectedParticipantsCount === 'number';

  const canStart = !isSubmitting;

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
    if (!canStart) {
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
      title="Start journey"
      description="Confirm that boarding is complete and the journey is ready to start."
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
            disabled={!canStart}
          >
            Start Journey
          </Button>
        </div>
      }
    >
      <div className="space-y-4">
        {/* Boarding Summary */}

        {hasParticipantCounts ? (
          <div className="rounded-lg border border-[var(--border)] bg-[var(--surface-muted)] p-3">
            <p className="text-sm font-medium text-[var(--foreground)]">
              Boarding summary
            </p>

            <div className="mt-3 grid grid-cols-2 gap-3">
              <div>
                <p className="text-xs text-[var(--foreground-muted)]">
                  Boarded
                </p>

                <p className="mt-1 text-lg font-semibold text-[var(--foreground)]">
                  {boardedParticipantsCount}
                </p>
              </div>

              <div>
                <p className="text-xs text-[var(--foreground-muted)]">
                  Expected
                </p>

                <p className="mt-1 text-lg font-semibold text-[var(--foreground)]">
                  {expectedParticipantsCount}
                </p>
              </div>
            </div>
          </div>
        ) : null}

        {/* Optional Context */}

        {description ? (
          <div className="text-sm leading-6 text-[var(--foreground-secondary)]">
            {description}
          </div>
        ) : null}

        {/* Confirmation Notice */}

        <div className="rounded-lg border border-[var(--border)] bg-[var(--surface-muted)] p-3 text-sm leading-6 text-[var(--foreground-secondary)]">
          Starting the journey records the transition from boarding to an
          active journey. Confirm that all required boarding checks have
          been completed before proceeding.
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

export default JourneyStartDialog;
