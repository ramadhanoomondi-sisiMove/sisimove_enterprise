
'use client';

import { useState } from 'react';

import { Button, Dialog } from '@/components/ui';

// =============================================================================
// Types
// =============================================================================

export interface NotificationDeliverySendDialogProps {
  readonly open: boolean;
  readonly notificationPublicId: string;
  readonly deliveryPublicId: string;
  readonly isPending?: boolean;
  readonly onConfirm: (
    notificationPublicId: string,
    deliveryPublicId: string,
    providerReference?: string,
  ) => void;
  readonly onClose: () => void;
}

// =============================================================================
// Component
// =============================================================================

export function NotificationDeliverySendDialog({
  open,
  notificationPublicId,
  deliveryPublicId,
  isPending = false,
  onConfirm,
  onClose,
}: NotificationDeliverySendDialogProps) {
  const [providerReference, setProviderReference] = useState('');

  const canSubmit =
    notificationPublicId.trim().length > 0 &&
    deliveryPublicId.trim().length > 0 &&
    !isPending;

  const handleClose = () => {
    if (isPending) return;

    setProviderReference('');
    onClose();
  };

  const handleConfirm = () => {
    if (!canSubmit) return;

    const reference = providerReference.trim();

    onConfirm(
      notificationPublicId,
      deliveryPublicId,
      reference || undefined,
    );
  };

  return (
    <Dialog
      open={open}
      onOpenChange={(nextOpen) => {
        if (!nextOpen) handleClose();
      }}
      title="Send notification delivery"
      description="Confirm sending this notification delivery."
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
            size="sm"
            disabled={!canSubmit}
            loading={isPending}
            onClick={handleConfirm}
          >
            Send delivery
          </Button>
        </div>
      }
    >
      <div className="space-y-4">
        <div className="space-y-1.5">
          <label
            htmlFor="notification-delivery-provider-reference"
            className="text-sm font-medium text-[var(--foreground)]"
          >
            Provider reference
            <span className="ml-1 font-normal text-[var(--foreground-secondary)]">
              (optional)
            </span>
          </label>

          <input
            id="notification-delivery-provider-reference"
            value={providerReference}
            onChange={(event) =>
              setProviderReference(event.target.value)
            }
            placeholder="Enter provider reference"
            disabled={isPending}
            className="w-full rounded-lg border border-[var(--border)] bg-[var(--surface)] px-3 py-2 text-sm text-[var(--foreground)] outline-none focus:border-[var(--primary)]"
          />
        </div>

        <p className="text-xs text-[var(--foreground-secondary)]">
          Leave the provider reference empty if one is not available.
          The backend will enforce the applicable delivery lifecycle
          rules.
        </p>
      </div>
    </Dialog>
  );
}

export default NotificationDeliverySendDialog;
