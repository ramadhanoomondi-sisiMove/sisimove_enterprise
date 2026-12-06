
'use client';

// -----------------------------------------------------------------------------
// sisiMove — Recovery Operation Confirmation
// -----------------------------------------------------------------------------
//
// Responsibilities:
// - Provide a reusable confirmation dialog for recovery lifecycle operations.
// - Support warning, danger, and success operation tones.
// - Prevent dismissal while an operation is being submitted.
// - Delegate operation execution to the parent component.
//
// -----------------------------------------------------------------------------

import type {
  ReactNode,
} from 'react';

import {
  Button,
  Dialog,
} from '@/components/ui';

// -----------------------------------------------------------------------------
// Types
// -----------------------------------------------------------------------------

export type RecoveryOperationTone =
  | 'warning'
  | 'danger'
  | 'success';

export interface RecoveryOperationConfirmationProps {
  open: boolean;
  title: string;
  description: string;
  confirmLabel: string;
  tone?: RecoveryOperationTone;
  isLoading?: boolean;
  onConfirm: () => void;
  onCancel: () => void;
  children?: ReactNode;
}

// -----------------------------------------------------------------------------
// Helpers
// -----------------------------------------------------------------------------

function getConfirmButtonVariant(
  tone: RecoveryOperationTone,
): 'primary' | 'danger' {
  switch (tone) {
    case 'danger':
      return 'danger';

    case 'success':
    case 'warning':
    default:
      return 'primary';
  }
}

// -----------------------------------------------------------------------------
// Recovery Operation Confirmation
// -----------------------------------------------------------------------------

export function RecoveryOperationConfirmation({
  open,
  title,
  description,
  confirmLabel,
  tone = 'warning',
  isLoading = false,
  onConfirm,
  onCancel,
  children,
}: RecoveryOperationConfirmationProps) {
  // ---------------------------------------------------------------------------
  // Close Handler
  // ---------------------------------------------------------------------------

  function handleOpenChange(nextOpen: boolean) {
    if (isLoading && !nextOpen) {
      return;
    }

    if (!nextOpen) {
      onCancel();
    }
  }

  // ---------------------------------------------------------------------------
  // Render
  // ---------------------------------------------------------------------------

  return (
    <Dialog
      open={open}
      onOpenChange={handleOpenChange}
      title={title}
      description={description}
      size="md"
      closeOnBackdropClick={!isLoading}
      closeOnEscape={!isLoading}
      showCloseButton={!isLoading}
      footer={
        <>
          <Button
            type="button"
            variant="outline"
            onClick={onCancel}
            disabled={isLoading}
          >
            Keep recovery
          </Button>

          <Button
            type="button"
            variant={getConfirmButtonVariant(tone)}
            onClick={onConfirm}
            loading={isLoading}
          >
            {confirmLabel}
          </Button>
        </>
      }
    >
      {children && (
        <div className="space-y-3">
          {children}
        </div>
      )}
    </Dialog>
  );
}
