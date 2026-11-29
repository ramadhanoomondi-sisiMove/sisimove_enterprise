
'use client';

import {
  useState,
  type ReactNode,
} from 'react';

import {
  Button,
  Dialog,
} from '@/components/ui';

import { SettlementOperationFeedback } from './SettlementOperationFeedback';

// -----------------------------------------------------------------------------
// sisiMove Admin — Settlement Operation Confirmation
// -----------------------------------------------------------------------------
//
// Responsibilities:
// - Provide a shared confirmation dialog for settlement operations.
// - Manage submission state and local operation feedback.
// - Close the dialog only after a successful operation or explicit dismissal.
//
// Architecture:
// - Receives the operation callback from its owner.
// - Does not call APIs or determine lifecycle eligibility.
// -----------------------------------------------------------------------------

export interface SettlementOperationConfirmationProps {
  readonly open: boolean;
  readonly onOpenChange: (open: boolean) => void;
  readonly title: string;
  readonly description: string;
  readonly confirmLabel: string;
  readonly children?: ReactNode;
  readonly confirmVariant?: 'primary' | 'danger';
  readonly confirmDisabled?: boolean;
  readonly onConfirm: () => Promise<void>;
  readonly className?: string;
}

export function SettlementOperationConfirmation({
  open,
  onOpenChange,
  title,
  description,
  confirmLabel,
  children,
  confirmVariant = 'primary',
  confirmDisabled = false,
  onConfirm,
  className,
}: SettlementOperationConfirmationProps) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<unknown>();

  const handleConfirm = async () => {
    if (isSubmitting || confirmDisabled) {
      return;
    }

    setIsSubmitting(true);
    setError(undefined);

    try {
      await onConfirm();
      onOpenChange(false);
    } catch (operationError) {
      setError(operationError);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleOpenChange = (nextOpen: boolean) => {
    if (isSubmitting && !nextOpen) {
      return;
    }

    if (nextOpen) {
      setError(undefined);
    }

    onOpenChange(nextOpen);
  };

  return (
    <Dialog
      open={open}
      onOpenChange={handleOpenChange}
      title={title}
      description={description}
      size="md"
      closeOnBackdropClick={!isSubmitting}
      closeOnEscape={!isSubmitting}
      showCloseButton={!isSubmitting}
      className={className}
      footer={
        <div className="flex justify-end gap-2">
          <Button
            type="button"
            variant="outline"
            disabled={isSubmitting}
            onClick={() => handleOpenChange(false)}
          >
            Cancel
          </Button>

          <Button
            type="button"
            variant={confirmVariant}
            loading={isSubmitting}
            disabled={confirmDisabled}
            onClick={handleConfirm}
          >
            {confirmLabel}
          </Button>
        </div>
      }
    >
      <div className="space-y-4">
        {children}

        <SettlementOperationFeedback error={error} />
      </div>
    </Dialog>
  );
}
