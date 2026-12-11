
'use client';

import { Button, Dialog } from '@/components/ui';

// =============================================================================
// Types
// =============================================================================

export type NotificationOperationConfirmationVariant =
  | 'default'
  | 'danger';

export interface NotificationOperationConfirmationProps {
  readonly open: boolean;
  readonly title: string;
  readonly description: string;
  readonly confirmLabel?: string;
  readonly cancelLabel?: string;
  readonly pendingLabel?: string;
  readonly isPending?: boolean;
  readonly variant?: NotificationOperationConfirmationVariant;
  readonly onConfirm: () => void;
  readonly onClose: () => void;
}

// =============================================================================
// Component
// =============================================================================

export function NotificationOperationConfirmation({
  open,
  title,
  description,
  confirmLabel = 'Confirm',
  cancelLabel = 'Cancel',
  pendingLabel = 'Processing...',
  isPending = false,
  variant = 'default',
  onConfirm,
  onClose,
}: NotificationOperationConfirmationProps) {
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
        <div className="flex w-full justify-end gap-2">
          <Button
            type="button"
            variant="outline"
            size="sm"
            disabled={isPending}
            onClick={onClose}
          >
            {cancelLabel}
          </Button>

          <Button
            type="button"
            variant={variant === 'danger' ? 'danger' : 'primary'}
            size="sm"
            loading={isPending}
            onClick={onConfirm}
          >
            {isPending ? pendingLabel : confirmLabel}
          </Button>
        </div>
      }
    >
      <p className="text-sm leading-6 text-[var(--foreground-secondary)]">
        {description}
      </p>
    </Dialog>
  );
}

export default NotificationOperationConfirmation;
