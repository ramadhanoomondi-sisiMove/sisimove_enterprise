'use client';

import type { ReactNode } from 'react';

import { Button, Dialog } from '@/components/ui';

export interface AccountingOperationConfirmationProps {
  readonly open: boolean;
  readonly title: string;
  readonly description: string;
  readonly confirmLabel: string;
  readonly isPending?: boolean;
  readonly destructive?: boolean;
  readonly onConfirm: () => void;
  readonly onOpenChange: (open: boolean) => void;
  readonly children?: ReactNode;
}

export function AccountingOperationConfirmation({
  open,
  title,
  description,
  confirmLabel,
  isPending = false,
  destructive = false,
  onConfirm,
  onOpenChange,
  children,
}: AccountingOperationConfirmationProps) {
  return (
    <Dialog
      open={open}
      onOpenChange={onOpenChange}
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
            disabled={isPending}
            onClick={() => onOpenChange(false)}
          >
            Cancel
          </Button>

          <Button
            variant={destructive ? 'danger' : 'primary'}
            loading={isPending}
            onClick={onConfirm}
          >
            {confirmLabel}
          </Button>
        </>
      }
    >
      {children}
    </Dialog>
  );
}