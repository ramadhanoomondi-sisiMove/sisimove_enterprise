
'use client';

import { useState } from 'react';

import { Button, Dialog } from '@/components/ui';

// =============================================================================
// Types
// =============================================================================

export interface NotificationDeliveryFailDialogProps {
  readonly open: boolean;
  readonly notificationPublicId: string;
  readonly deliveryPublicId: string;
  readonly isPending?: boolean;
  readonly onConfirm: (
    notificationPublicId: string,
    deliveryPublicId: string,
    failureReason: string,
  ) => void;
  readonly onClose: () => void;
}

// =============================================================================
// Component
// =============================================================================

export function NotificationDeliveryFailDialog({
  open,
  notificationPublicId,
  deliveryPublicId,
  isPending = false,
  onConfirm,
  onClose,
}: NotificationDeliveryFailDialogProps) {
  const [failureReason, setFailureReason] = useState('');

  const canSubmit =
    notificationPublicId.trim().length > 0 &&
    deliveryPublicId.trim().length > 0 &&
    failureReason.trim().length > 0 &&
    !isPending;

  const handleClose = () => {
    if (isPending) return;

    setFailureReason('');
    onClose();
  };

  const handleConfirm = () => {
    if (!canSubmit) return;

    onConfirm(
      notificationPublicId,
      deliveryPublicId,
      failureReason.trim(),
    );
  };

  return (
    <Dialog
      open={open}
      onOpenChange={(nextOpen) => {
        if (!nextOpen) handleClose();
      }}
      title="Mark delivery as failed"
      description="Provide a reason for the delivery failure."
      size="md"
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
            variant="danger"
            size="sm"
            disabled={!canSubmit}
            loading={isPending}
            onClick={handleConfirm}
          >
            Mark as failed
          </Button>
        </div>
      }
    >
      <div className="space-y-4">
        <div className="space-y-1.5">
          <label
            htmlFor="notification-delivery-failure-reason"
            className="text-sm font-medium text-[var(--foreground)]"
          >
            Failure reason *
          </label>

          <textarea
            id="notification-delivery-failure-reason"
            value={failureReason}
            onChange={(event) =>
              setFailureReason(event.target.value)
            }
            placeholder="Explain why this delivery failed..."
            rows={4}
            required
            disabled={isPending}
            className="w-full resize-y rounded-lg border border-[var(--border)] bg-[var(--surface)] px-3 py-2 text-sm text-[var(--foreground)] outline-none focus:border-[var(--primary)]"
          />

          <p className="text-xs text-[var(--foreground-secondary)]">
            A failure reason is required.
          </p>
        </div>
      </div>
    </Dialog>
  );
}

export default NotificationDeliveryFailDialog;
