
'use client';

// -----------------------------------------------------------------------------
// sisiMove — Messaging Operation Confirmation
// -----------------------------------------------------------------------------
//
// Responsibilities:
// - Provide a reusable confirmation dialog for messaging operations.
// - Support configurable titles, descriptions and action labels.
// - Support custom confirmation content.
// - Support loading and disabled states.
// - Delegate operation execution to the consuming component.
// - Reuse the shared Dialog and Button primitives.
//
// Architecture:
// - This component owns confirmation presentation only.
// - It does not perform API requests.
// - It does not own messaging lifecycle operations.
// - Operation execution and dialog state remain with the parent.
//
// -----------------------------------------------------------------------------

import type {
  ReactNode,
} from 'react';

import {
  Button,
  Dialog,
} from '@/components/ui';

// =============================================================================
// Types
// =============================================================================

export interface MessagingOperationConfirmationProps {
  readonly open: boolean;

  readonly onOpenChange: (open: boolean) => void;

  readonly title: string;

  readonly description?: string;

  readonly children?: ReactNode;

  readonly confirmLabel?: string;

  readonly cancelLabel?: string;

  readonly confirmVariant?: 'primary' | 'danger';

  readonly isConfirming?: boolean;

  readonly isDisabled?: boolean;

  readonly onConfirm: () => void | Promise<void>;
}

// =============================================================================
// Messaging Operation Confirmation
// =============================================================================

export function MessagingOperationConfirmation({
  open,
  onOpenChange,
  title,
  description,
  children,
  confirmLabel = 'Confirm',
  cancelLabel = 'Cancel',
  confirmVariant = 'primary',
  isConfirming = false,
  isDisabled = false,
  onConfirm,
}: MessagingOperationConfirmationProps) {
  // ---------------------------------------------------------------------------
  // Handlers
  // ---------------------------------------------------------------------------

  function handleConfirm(): void {
    void onConfirm();
  }

  function handleCancel(): void {
    if (isConfirming) {
      return;
    }

    onOpenChange(false);
  }

  // ---------------------------------------------------------------------------
  // Footer
  // ---------------------------------------------------------------------------

  const footer = (
    <>
      <Button
        type="button"
        variant="outline"
        size="md"
        disabled={isConfirming}
        onClick={handleCancel}
      >
        {cancelLabel}
      </Button>

      <Button
        type="button"
        variant={confirmVariant}
        size="md"
        loading={isConfirming}
        disabled={isDisabled}
        onClick={handleConfirm}
      >
        {confirmLabel}
      </Button>
    </>
  );

  // ---------------------------------------------------------------------------
  // Render
  // ---------------------------------------------------------------------------

  return (
    <Dialog
      open={open}
      onOpenChange={onOpenChange}
      title={title}
      description={description}
      footer={footer}
      size="sm"
      closeOnBackdropClick={!isConfirming}
      closeOnEscape={!isConfirming}
      showCloseButton={!isConfirming}
    >
      {children && (
        <div className="text-sm leading-6 text-[var(--foreground-secondary)]">
          {children}
        </div>
      )}
    </Dialog>
  );
}
