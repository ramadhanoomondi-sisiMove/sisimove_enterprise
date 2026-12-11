
'use client';

import { Button, Dialog } from '@/components/ui';

// =============================================================================
// Types
// =============================================================================

export interface NotificationDeliveryDeliverDialogProps {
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

export function NotificationDeliveryDeliverDialog({
  open,
  notificationPublicId,
  deliveryPublicId,
  isPending = false,
  onConfirm,
  onClose,
}: NotificationDeliveryDeliverDialogProps) {
  const canConfirm =
    notificationPublicId.trim().length > 0 &&
    deliveryPublicId.trim().length > 0 &&
    !isPending;

  const handleClose = () => {
    if (isPending) return;

    onClose();
  };

  const handleConfirm = () => {
    if (!canConfirm) return;

    onConfirm(notificationPublicId, deliveryPublicId);
  };

  return (
    <Dialog
      open={open}
      onOpenChange={(nextOpen) => {
        if (!nextOpen) handleClose();
      }}
      title="Mark delivery as delivered"
      description="Confirm that the notification delivery was successfully delivered."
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
            disabled={!canConfirm}
            loading={isPending}
            onClick={handleConfirm}
          >
            Confirm delivery
          </Button>
        </div>
      }
    >
      <div className="space-y-3">
        <p className="text-sm text-[var(--foreground-secondary)]">
          You are confirming successful delivery of this notification
          through its selected channel.
        </p>

        <p className="text-xs text-[var(--foreground-secondary)]">
          This operation does not mark the parent notification as read.
          The backend will enforce the delivery lifecycle rules.
        </p>
      </div>
    </Dialog>
  );
}

export default NotificationDeliveryDeliverDialog;
