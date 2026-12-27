
'use client';

import type { ReactNode, HTMLAttributes } from 'react';
import { Button, Dialog } from '@/components/ui';

export interface JourneyBoardProviderDialogProps
  extends Omit<HTMLAttributes<HTMLDivElement>, 'children' | 'title'> {
  readonly open: boolean;
  readonly onOpenChange: (open: boolean) => void;
  readonly onConfirm: () => void | Promise<void>;
  readonly isSubmitting?: boolean;
  readonly error?: string | null;
  readonly description?: ReactNode;
}

export function JourneyBoardProviderDialog({
  open,
  onOpenChange,
  onConfirm,
  isSubmitting = false,
  error = null,
  description,
  className,
  ...props
}: JourneyBoardProviderDialogProps) {
  const handleConfirm = () => {
    if (isSubmitting) {
      return;
    }

    void onConfirm();
  };

  const handleOpenChange = (nextOpen: boolean) => {
    if (isSubmitting && !nextOpen) {
      return;
    }

    onOpenChange(nextOpen);
  };

  return (
    <Dialog
      {...props}
      open={open}
      onOpenChange={handleOpenChange}
      title="Confirm provider boarding"
      size="sm"
      closeOnEscape={!isSubmitting}
      closeOnBackdropClick={!isSubmitting}
      className={className}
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
          >
            Confirm Boarding
          </Button>
        </div>
      }
    >
      <div className="space-y-4">
        <p className="text-sm leading-6 text-[var(--foreground-secondary)]">
          {description ??
            'Confirm that you are present and ready to operate this journey. Your provider boarding status will be recorded.'}
        </p>

        {error ? (
          <div
            role="alert"
            aria-live="polite"
            className="rounded-lg border border-[var(--danger)]/30 bg-[var(--danger-soft)] px-3 py-2 text-sm text-[var(--danger)]"
          >
            {error}
          </div>
        ) : null}
      </div>
    </Dialog>
  );
}

export default JourneyBoardProviderDialog;
