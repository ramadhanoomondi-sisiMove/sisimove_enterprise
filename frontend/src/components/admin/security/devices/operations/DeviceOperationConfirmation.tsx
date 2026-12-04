'use client';

import type { ReactNode } from 'react';

import { Button } from '@/components/ui';
import { Dialog } from '@/components/ui/dialog';

export interface DeviceOperationConfirmationProps {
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

export function DeviceOperationConfirmation({
  open,
  title,
  description,
  confirmLabel,
  confirmVariant = 'primary',
  isPending = false,
  confirmDisabled = false,
  onConfirm,
  onClose,
  children,
}: DeviceOperationConfirmationProps) {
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
      size="sm"
      closeOnBackdropClick={!isPending}
      closeOnEscape={!isPending}
      showCloseButton={!isPending}
      footer={
        <>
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
        </>
      }
    >
      <div className="space-y-4">
        {children}
      </div>
    </Dialog>
  );
}