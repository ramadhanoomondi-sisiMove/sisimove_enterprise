
'use client';

import { Button, Dialog } from '@/components/ui';

// =============================================================================
// Types
// =============================================================================

export interface NotificationCancelDialogProps {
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

export function NotificationCancelDialog({
  open,
  notificationPublicId,
  notificationTitle,
  isPending = false,
  onConfirm,
  onClose,
}: NotificationCancelDialogProps) {
  const canCancel =
    notificationPublicId.trim().length > 0 && !isPending;

  const handleClose = () => {
    if (isPending) return;

    onClose();
  };

  const handleConfirm = () => {
    if (!canCancel) return;

    onConfirm(notificationPublicId);
  };

  return (
    <Dialog
      open={open}
      onOpenChange={(nextOpen) => {
        if (!nextOpen) handleClose();
      }}
      title="Cancel notification"
      description="Confirm whether this notification should be cancelled."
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
            Keep notification
          </Button>

          <Button
            type="button"
            variant="danger"
            size="sm"
            disabled={!canCancel}
            loading={isPending}
            onClick={handleConfirm}
          >
            Cancel notification
          </Button>
        </div>
      }
    >
      <div className="space-y-3">
        {notificationTitle && (
          <div className="rounded-lg border border-[var(--border)] bg-[var(--surface)] p-3">
            <p className="text-xs text-[var(--foreground-secondary)]">
              Notification
            </p>

            <p className="mt-1 text-sm font-medium text-[var(--foreground)]">
              {notificationTitle}
            </p>
          </div>
        )}

        <p className="text-sm text-[var(--foreground-secondary)]">
          This action requests cancellation of the selected
          notification. The backend will enforce the applicable
          notification lifecycle rules.
        </p>

        <p className="text-xs text-[var(--foreground-secondary)]">
          This operation does not delete the notification record.
        </p>
      </div>
    </Dialog>
  );
}

export default NotificationCancelDialog;
