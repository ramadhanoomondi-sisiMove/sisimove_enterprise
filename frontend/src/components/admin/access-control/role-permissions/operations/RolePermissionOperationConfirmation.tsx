
'use client';

import type { ReactNode } from 'react';

import {
  Button,
  Dialog,
} from '@/components/ui';

export interface RolePermissionOperationConfirmationProps {
  readonly open: boolean;
  readonly onOpenChange: (open: boolean) => void;
  readonly title: string;
  readonly description: string;
  readonly confirmLabel: string;
  readonly cancelLabel?: string;
  readonly loading?: boolean;
  readonly destructive?: boolean;
  readonly children?: ReactNode;
  readonly onConfirm: () => void;
}

export function RolePermissionOperationConfirmation({
  open,
  onOpenChange,
  title,
  description,
  confirmLabel,
  cancelLabel = 'Cancel',
  loading = false,
  destructive = false,
  children,
  onConfirm,
}: RolePermissionOperationConfirmationProps) {
  return (
    <Dialog
      open={open}
      onOpenChange={onOpenChange}
      title={title}
      description={description}
    >
      <div className="space-y-5">
        {children}

        <div className="flex flex-col-reverse justify-end gap-2 sm:flex-row">
          <Button
            variant="outline"
            disabled={loading}
            onClick={() => onOpenChange(false)}
          >
            {cancelLabel}
          </Button>

          <Button
            variant={destructive ? 'danger' : 'primary'}
            loading={loading}
            onClick={onConfirm}
          >
            {confirmLabel}
          </Button>
        </div>
      </div>
    </Dialog>
  );
}
