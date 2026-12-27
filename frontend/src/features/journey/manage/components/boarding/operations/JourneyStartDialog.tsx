
'use client';

import type { ReactNode } from 'react';
import { Button, Dialog } from '@/components/ui';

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

export function JourneyStartDialog({
  open,
  onOpenChange,
  onConfirm,
  isSubmitting = false,
  error,
  description,
  boardedParticipantsCount,
  expectedParticipantsCount,
}: JourneyStartDialogProps) {
  const handleConfirm = () => {
    if (isSubmitting) {
      return;
    }

    void onConfirm();
  };

  const hasParticipantCounts =
    typeof boardedParticipantsCount === 'number' &&
    typeof expectedParticipantsCount === 'number';

  return (
    <Dialog
      open={open}
      onOpenChange={onOpenChange}
      title="Start journey"
      description="Confirm that boarding is complete and the journey is ready to start."
      size="sm"
      closeOnEscape={!isSubmitting}
      closeOnBackdropClick={!isSubmitting}
    >
      <div className="space-y-4">
        {hasParticipantCounts ? (
          <div className="rounded-lg border border-[var(--border)] bg-[var(--background-muted)] p-3">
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

        {description ? (
          <div className="text-sm text-[var(--foreground-secondary)]">
            {description}
          </div>
        ) : null}

        <div
          role="alert"
          className="rounded-lg border border-[var(--border)] bg-[var(--background-muted)] p-3 text-sm text-[var(--foreground-secondary)]"
        >
          Starting the journey records the transition from boarding to an
          active journey. Confirm that all required boarding checks have
          been completed.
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
          >
            Start Journey
          </Button>
        </div>
      </div>
    </Dialog>
  );
}

export default JourneyStartDialog;
