
'use client';

import { Button, Dialog } from '@/components/ui';

// =============================================================================
// Types
// =============================================================================

export interface NotificationDeliveryCancelDialogProps {
  readonly open: boolean;
  readonly notificationPublicId: string;
  readonly deliveryPublicId: string;
  readonly isPending?: boolean;
  readonly onConfirm: (
    notificationPublicId: string,
    deliveryPublicId: string,
  ) => void;
  readonly onClose: () => void;
}

// =============================================================================
// Component
// =============================================================================

export function NotificationDeliveryCancelDialog({
  open,
  notificationPublicId,
  deliveryPublicId,
  isPending = false,
  onConfirm,
  onClose,
}: NotificationDeliveryCancelDialogProps) {
  const canCancel =
    notificationPublicId.trim().length > 0 &&
    deliveryPublicId.trim().length > 0 &&
    !isPending;

  const handleClose = () => {
    if (isPending) return;

    onClose();
  };

  const handleConfirm = () => {
    if (!canCancel) return;

    onConfirm(notificationPublicId, deliveryPublicId);
  };

  return (
    <Dialog
      open={open}
      onOpenChange={(nextOpen) => {
        if (!nextOpen) handleClose();
      }}
      title="Cancel notification delivery"
      description="Confirm cancellation of this notification delivery."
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
            Keep delivery
          </Button>

          <Button
            type="button"
            variant="danger"
            size="sm"
            disabled={!canCancel}
            loading={isPending}
            onClick={handleConfirm}
          >
            Cancel delivery
          </Button>
        </div>
      }
    >
      <div className="space-y-3">
        <p className="text-sm text-[var(--foreground-secondary)]">
          You are about to request cancellation of this notification
          delivery.
        </p>

        <p className="text-xs text-[var(--foreground-secondary)]">
          This does not delete the delivery record or cancel the parent
          notification. The backend enforces the delivery lifecycle
          rules.
        </p>
      </div>
    </Dialog>
  );
}

export default NotificationDeliveryCancelDialog;
