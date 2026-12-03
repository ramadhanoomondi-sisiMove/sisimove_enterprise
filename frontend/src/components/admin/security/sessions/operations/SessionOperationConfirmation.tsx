'use client';

import type { ReactNode } from 'react';

import { Button, Dialog } from '@/components/ui';

export interface SessionOperationConfirmationProps {
  readonly open: boolean;
  readonly title: string;
  readonly description: string;
  readonly confirmLabel: string;
  readonly confirmVariant?: 'primary' | 'danger';
  readonly isPending?: boolean;
  readonly confirmDisabled?: boolean;
  readonly onConfirm: () => void;
  readonly onClose: () => void;
  readonly children?: ReactNode;
}

export function SessionOperationConfirmation({
  open,
  title,
  description,
  confirmLabel,
  confirmVariant = 'danger',
  isPending = false,
  confirmDisabled = false,
  onConfirm,
  onClose,
  children,
}: SessionOperationConfirmationProps) {
  return (
    <Dialog
      open={open}
      onOpenChange={(nextOpen) => {
        if (!nextOpen && !isPending) {
          onClose();
        }
      }}
      title={title}
      description={description}
      size="md"
      closeOnBackdropClick={!isPending}
      closeOnEscape={!isPending}
      showCloseButton={!isPending}
      footer={
        <div className="flex w-full flex-col-reverse gap-2 sm:flex-row sm:justify-end">
          <Button
            variant="outline"
            onClick={onClose}
            disabled={isPending}
          >
            Cancel
          </Button>

          <Button
            variant={confirmVariant}
            onClick={onConfirm}
            loading={isPending}
            disabled={confirmDisabled}
          >
            {confirmLabel}
          </Button>
        </div>
      }
    >
      <div className="space-y-4">
        {children}
      </div>
    </Dialog>
  );
}