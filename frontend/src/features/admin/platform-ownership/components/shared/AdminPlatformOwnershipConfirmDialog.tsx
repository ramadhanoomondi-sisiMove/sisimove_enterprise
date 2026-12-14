
'use client';

import type { ReactNode } from 'react';

import {
  AlertTriangle,
} from 'lucide-react';

import {
  Button,
  Dialog,
} from '@/components/ui';

export interface AdminPlatformOwnershipConfirmDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onConfirm: () => void;

  title?: string;
  description?: string;

  confirmLabel?: string;
  cancelLabel?: string;

  isLoading?: boolean;
  isDestructive?: boolean;

  children?: ReactNode;
}

/**
 * Confirmation dialog for protected ownership operations.
 *
 * This component only collects confirmation.
 * It does not perform API requests or enforce permissions.
 */
export function AdminPlatformOwnershipConfirmDialog({
  open,
  onOpenChange,
  onConfirm,
  title = 'Confirm ownership operation',
  description = 'Are you sure you want to continue with this operation?',
  confirmLabel = 'Confirm',
  cancelLabel = 'Cancel',
  isLoading = false,
  isDestructive = false,
  children,
}: AdminPlatformOwnershipConfirmDialogProps) {

  const footer = (
    <>
      <Button
        type="button"
        variant="outline"
        onClick={() => onOpenChange(false)}
        disabled={isLoading}
      >
        {cancelLabel}
      </Button>

      <Button
        type="button"
        variant={isDestructive ? 'outline' : 'primary'}
        className={
          isDestructive
            ? 'border-[var(--danger)] text-[var(--danger)] hover:bg-[var(--danger-soft)]'
            : undefined
        }
        loading={isLoading}
        disabled={isLoading}
        onClick={onConfirm}
      >
        {confirmLabel}
      </Button>
    </>
  );

  return (
    <Dialog
      open={open}
      onOpenChange={(nextOpen) => {
        if (!isLoading) {
          onOpenChange(nextOpen);
        }
      }}
      title={title}
      description={description}
      footer={footer}
      size="md"
      closeOnBackdropClick={!isLoading}
      closeOnEscape={!isLoading}
      showCloseButton={!isLoading}
    >
      <div className="space-y-4">
        {isDestructive && (
          <div className="flex items-start gap-3 rounded-[var(--radius-md)] border border-[var(--warning)]/20 bg-[var(--warning-soft)] p-3">
            <AlertTriangle
              className="mt-0.5 h-5 w-5 shrink-0 text-[var(--warning)]"
              aria-hidden="true"
            />

            <p className="text-sm leading-6 text-[var(--foreground-secondary)]">
              This is a sensitive platform ownership operation.
              Verify the details before proceeding.
            </p>
          </div>
        )}

        {children}
      </div>
    </Dialog>
  );
}
