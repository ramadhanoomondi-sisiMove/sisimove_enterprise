
'use client';

// -----------------------------------------------------------------------------
// sisiMove — Recovery Operation Result Modal
// -----------------------------------------------------------------------------
//
// Responsibilities:
// - Display the result of a recovery lifecycle operation.
// - Support successful and failed operation outcomes.
// - Provide consistent feedback across recovery operations.
// - Leave API errors and operation execution to the parent component.
//
// -----------------------------------------------------------------------------

import type {
  ReactNode,
} from 'react';

import {
  Badge,
  Button,
  Dialog,
} from '@/components/ui';

// -----------------------------------------------------------------------------
// Types
// -----------------------------------------------------------------------------

export type RecoveryOperationResultStatus =
  | 'success'
  | 'error';

export interface RecoveryOperationResultModalProps {
  open: boolean;
  status: RecoveryOperationResultStatus;
  title: string;
  description: string;
  onClose: () => void;
  closeLabel?: string;
  reference?: string;
  details?: ReactNode;
}

// -----------------------------------------------------------------------------
// Constants
// -----------------------------------------------------------------------------

const RESULT_STATUS_CONFIG = {
  success: {
    label: 'Successful',
    badgeVariant: 'success' as const,
  },
  error: {
    label: 'Failed',
    badgeVariant: 'danger' as const,
  },
};

// -----------------------------------------------------------------------------
// Recovery Operation Result Modal
// -----------------------------------------------------------------------------

export function RecoveryOperationResultModal({
  open,
  status,
  title,
  description,
  onClose,
  closeLabel = 'Close',
  reference,
  details,
}: RecoveryOperationResultModalProps) {
  const config = RESULT_STATUS_CONFIG[status];

  // ---------------------------------------------------------------------------
  // Close Handler
  // ---------------------------------------------------------------------------

  function handleOpenChange(nextOpen: boolean) {
    if (!nextOpen) {
      onClose();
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
      closeOnBackdropClick
      closeOnEscape
      showCloseButton
      footer={
        <Button
          type="button"
          variant="primary"
          onClick={onClose}
        >
          {closeLabel}
        </Button>
      }
    >
      <div className="space-y-4">
        <div className="flex items-center justify-between gap-3">
          <p className="text-sm text-[var(--foreground-muted)]">
            Operation result
          </p>

          <Badge variant={config.badgeVariant}>
            {config.label}
          </Badge>
        </div>

        {reference && (
          <div className="rounded-[var(--radius-md)] border border-[var(--border-subtle)] bg-[var(--background-subtle)] p-3">
            <p className="text-xs font-medium uppercase tracking-wide text-[var(--foreground-muted)]">
              Recovery reference
            </p>

            <p className="mt-1 break-all font-mono text-sm text-[var(--foreground)]">
              {reference}
            </p>
          </div>
        )}

        {details && (
          <div className="text-sm text-[var(--foreground-secondary)]">
            {details}
          </div>
        )}
      </div>
    </Dialog>
  );
}
