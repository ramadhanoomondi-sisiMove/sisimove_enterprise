
'use client';

import { useState } from 'react';
import type { ReactNode } from 'react';
import { Button, Dialog, Textarea } from '@/components/ui';

export interface JourneyCancelBoardingDialogProps {
  readonly open: boolean;
  readonly onOpenChange: (open: boolean) => void;
  readonly onConfirm: (reason?: string) => void | Promise<void>;
  readonly isSubmitting?: boolean;
  readonly error?: string | null;
  readonly description?: ReactNode;
  readonly requireReason?: boolean;
}

export function JourneyCancelBoardingDialog({
  open,
  onOpenChange,
  onConfirm,
  isSubmitting = false,
  error,
  description,
  requireReason = false,
}: JourneyCancelBoardingDialogProps) {
  const [reason, setReason] = useState('');

  const normalizedReason = reason.trim();
  const isReasonInvalid = requireReason && !normalizedReason;

  const handleOpenChange = (nextOpen: boolean) => {
    if (isSubmitting) {
      return;
    }

    if (!nextOpen) {
      setReason('');
    }

    onOpenChange(nextOpen);
  };

  const handleConfirm = () => {
    if (isSubmitting || isReasonInvalid) {
      return;
    }

    void onConfirm(normalizedReason || undefined);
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
          Confirm that this is the intended action before proceeding.
        </div>

        <div className="space-y-2">
          <label
            htmlFor="journey-boarding-cancellation-reason"
            className="block text-sm font-medium text-[var(--foreground)]"
          >
            Reason
            {requireReason ? (
              <span className="ml-1 text-[var(--danger)]">*</span>
            ) : (
              <span className="ml-1 text-[var(--foreground-muted)]">
                (optional)
              </span>
            )}
          </label>

          <Textarea
            id="journey-boarding-cancellation-reason"
            value={reason}
            onChange={(event) => setReason(event.target.value)}
            placeholder="Enter the reason for cancelling boarding..."
            disabled={isSubmitting}
            rows={3}
          />

          {isReasonInvalid ? (
            <p className="text-xs text-[var(--danger)]">
              A cancellation reason is required.
            </p>
          ) : null}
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
            disabled={isReasonInvalid}
          >
            Cancel Boarding
          </Button>
        </div>
      </div>
    </Dialog>
  );
}

export default JourneyCancelBoardingDialog;
