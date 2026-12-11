
'use client';

import { Button, Dialog } from '@/components/ui';

// =============================================================================
// Types
// =============================================================================

export interface NotificationReadDialogProps {
  readonly open: boolean;
  readonly notificationPublicId: string;
  readonly notificationTitle?: string;
  readonly isPending?: boolean;
  readonly onConfirm: (notificationPublicId: string) => void;
  readonly onClose: () => void;
}

// =============================================================================
// Component
// =============================================================================

export function NotificationReadDialog({
  open,
  notificationPublicId,
  notificationTitle,
  isPending = false,
  onConfirm,
  onClose,
}: NotificationReadDialogProps) {
  const handleConfirm = () => {
    if (isPending || !notificationPublicId.trim()) return;

    onConfirm(notificationPublicId);
  };

  const handleClose = () => {
    if (isPending) return;

    onClose();
  };

  return (
    <Dialog
      open={open}
      onOpenChange={(nextOpen) => {
        if (!nextOpen) {
          handleClose();
        }
      }}
      title="Mark notification as read"
      description="Confirm that this notification should be marked as read."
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
            onClick={handleClose}
          >
            Cancel
          </Button>

          <Button
            type="button"
            size="sm"
            loading={isPending}
            disabled={
              isPending || !notificationPublicId.trim()
            }
            onClick={handleConfirm}
          >
            Mark as read
          </Button>
        </div>
      }
    >
      <div className="space-y-3">
        <p className="text-sm text-[var(--foreground-secondary)]">
          {notificationTitle
            ? `You are about to mark "${notificationTitle}" as read.`
            : 'You are about to mark the selected notification as read.'}
        </p>

        <p className="text-xs text-[var(--foreground-secondary)]">
          The operation will be processed according to the
          notification lifecycle rules.
        </p>
      </div>
    </Dialog>
  );
}

export default NotificationReadDialog;
