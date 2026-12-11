
'use client';

import { Button, Dialog } from '@/components/ui';

// =============================================================================
// Types
// =============================================================================

export interface NotificationSendDialogProps {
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

export function NotificationSendDialog({
  open,
  notificationPublicId,
  notificationTitle,
  isPending = false,
  onConfirm,
  onClose,
}: NotificationSendDialogProps) {
  const handleConfirm = () => {
    const publicId = notificationPublicId.trim();

    if (!publicId || isPending) return;

    onConfirm(publicId);
  };

  return (
    <Dialog
      open={open}
      onOpenChange={(nextOpen) => {
        if (!nextOpen && !isPending) {
          onClose();
        }
      }}
      title="Send notification"
      description="Confirm that you want to send this notification."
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
            Cancel
          </Button>

          <Button
            type="button"
            size="sm"
            loading={isPending}
            disabled={!notificationPublicId.trim()}
            onClick={handleConfirm}
          >
            Send notification
          </Button>
        </div>
      }
    >
      <div className="space-y-3">
        {notificationTitle && (
          <div className="rounded-lg border border-[var(--border)] bg-[var(--surface-secondary)] p-3">
            <p className="text-xs font-medium text-[var(--foreground-secondary)]">
              Notification
            </p>

            <p className="mt-1 text-sm font-semibold text-[var(--foreground)]">
              {notificationTitle}
            </p>
          </div>
        )}

        <p className="text-sm leading-6 text-[var(--foreground-secondary)]">
          This action will attempt to transition the notification from
          its current lifecycle state to SENT, subject to the backend&apos;s
          lifecycle rules.
        </p>

        <p className="break-all text-xs text-[var(--foreground-secondary)]">
          Public ID: {notificationPublicId || 'Not provided'}
        </p>
      </div>
    </Dialog>
  );
}

export default NotificationSendDialog;
