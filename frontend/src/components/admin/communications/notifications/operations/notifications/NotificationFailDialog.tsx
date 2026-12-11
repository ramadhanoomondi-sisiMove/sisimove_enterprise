
'use client';

import { useState } from 'react';

import { Button, Dialog } from '@/components/ui';

// =============================================================================
// Types
// =============================================================================

export interface NotificationFailDialogProps {
  readonly open: boolean;
  readonly notificationPublicId: string;
  readonly notificationTitle?: string;
  readonly isPending?: boolean;
  readonly onConfirm: (
    notificationPublicId: string,
    failureReason: string,
  ) => void;
  readonly onClose: () => void;
}

// =============================================================================
// Component
// =============================================================================

export function NotificationFailDialog({
  open,
  notificationPublicId,
  notificationTitle,
  isPending = false,
  onConfirm,
  onClose,
}: NotificationFailDialogProps) {
  const [failureReason, setFailureReason] = useState('');

  const canSubmit =
    notificationPublicId.trim().length > 0 &&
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
      failureReason.trim(),
    );
  };

  return (
    <Dialog
      open={open}
      onOpenChange={(nextOpen) => {
        if (!nextOpen) handleClose();
      }}
      title="Mark notification as failed"
      description="Provide a reason for marking this notification as failed."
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

        <div className="space-y-1.5">
          <label
            htmlFor="notification-failure-reason"
            className="text-sm font-medium text-[var(--foreground)]"
          >
            Failure reason *
          </label>

          <textarea
            id="notification-failure-reason"
            value={failureReason}
            onChange={(event) =>
              setFailureReason(event.target.value)
            }
            placeholder="Explain why this notification failed..."
            rows={4}
            required
            disabled={isPending}
            className="w-full resize-y rounded-lg border border-[var(--border)] bg-[var(--surface)] px-3 py-2 text-sm text-[var(--foreground)] outline-none focus:border-[var(--primary)]"
          />

          <p className="text-xs text-[var(--foreground-secondary)]">
            A failure reason is required for this operation.
          </p>
        </div>
      </div>
    </Dialog>
  );
}

export default NotificationFailDialog;
