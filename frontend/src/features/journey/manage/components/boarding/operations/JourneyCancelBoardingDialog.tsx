
'use client';

import type { ReactNode } from 'react';
import { Button, Dialog } from '@/components/ui';

export interface JourneyCancelBoardingDialogProps {
  readonly open: boolean;
  readonly onOpenChange: (open: boolean) => void;
  readonly onConfirm: () => void | Promise<void>;
  readonly isSubmitting?: boolean;
  readonly error?: string | null;
  readonly description?: ReactNode;
}

export function JourneyCancelBoardingDialog({
  open,
  onOpenChange,
  onConfirm,
  isSubmitting = false,
  error,
  description,
}: JourneyCancelBoardingDialogProps) {
  const handleOpenChange = (nextOpen: boolean) => {
    if (isSubmitting) {
      return;
    }

    onOpenChange(nextOpen);
  };

  const handleConfirm = () => {
    if (isSubmitting) {
      return;
    }

    void onConfirm();
  };

  return (
    <Dialog
      open={open}
      onOpenChange={handleOpenChange}
      title="Cancel boarding"
      description="Confirm that boarding for this journey should be cancelled."
      size="md"
      closeOnEscape={!isSubmitting}
      closeOnBackdropClick={!isSubmitting}
    >
      <div className="space-y-4">
        {description ? (
          <div className="text-sm text-[var(--foreground-secondary)]">
            {description}
          </div>
        ) : null}

        <div
          role="alert"
          className="rounded-lg border border-[var(--danger)]/30 bg-[var(--danger-soft)] p-3 text-sm text-[var(--danger)]"
        >
          Cancelling boarding records the boarding process as cancelled.
          This action affects the boarding lifecycle. Confirm that this is
          the intended action before proceeding.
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
            onClick={() => handleOpenChange(false)}
            disabled={isSubmitting}
          >
            Keep Boarding
          </Button>

          <Button
            variant="primary"
            onClick={handleConfirm}
            loading={isSubmitting}
            disabled={isSubmitting}
          >
            Cancel Boarding
          </Button>
        </div>
      </div>
    </Dialog>
  );
}

export default JourneyCancelBoardingDialog;
