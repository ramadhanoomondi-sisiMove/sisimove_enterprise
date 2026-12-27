
'use client';

// -----------------------------------------------------------------------------
// Path:
// src/features/provider/journey-management/components/boarding/operations/JourneyOpenBoardingDialog.tsx
//
// sisiMove — Open Journey Boarding Dialog
//
// Responsibilities:
// - confirm the provider's intention to open boarding;
// - expose submitting and error states;
// - delegate the actual operation to the parent;
// - remain independent of API and permission implementations.
// -----------------------------------------------------------------------------

import type { ReactNode } from 'react';

import { Button, Dialog } from '@/components/ui';

// =============================================================================
// Props
// =============================================================================

export interface JourneyOpenBoardingDialogProps {
  readonly open: boolean;
  readonly onOpenChange: (open: boolean) => void;
  readonly onConfirm: () => void | Promise<void>;

  readonly isSubmitting?: boolean;
  readonly error?: string | null;

  readonly description?: ReactNode;
}

// =============================================================================
// Component
// =============================================================================

export function JourneyOpenBoardingDialog({
  open,
  onOpenChange,
  onConfirm,
  isSubmitting = false,
  error = null,
  description,
}: JourneyOpenBoardingDialogProps) {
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
    if (isSubmitting) {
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
      title="Open boarding?"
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
          >
            Open boarding
          </Button>
        </div>
      }
    >
      <div className="space-y-4">
        <div className="flex items-start gap-3">
          <div
            aria-hidden="true"
            className="flex size-10 shrink-0 items-center justify-center rounded-full bg-[var(--primary)]/10 text-[var(--primary)]"
          >
            <span className="text-lg">✓</span>
          </div>

          <p className="min-w-0 text-sm leading-6 text-[var(--foreground-secondary)]">
            {description ??
              'Opening boarding will allow the provider to begin recording participant boarding for this journey. Make sure the journey is ready for boarding.'}
          </p>
        </div>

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

export default JourneyOpenBoardingDialog;
