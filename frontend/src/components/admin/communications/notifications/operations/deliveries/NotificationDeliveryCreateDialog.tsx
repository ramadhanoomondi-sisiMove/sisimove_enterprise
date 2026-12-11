
'use client';

import { useState } from 'react';

import type { FormEvent } from 'react';

import { Button, Dialog } from '@/components/ui';

import {
  AdminNotificationChannel,
} from '@/features/admin/communications/notifications';

// =============================================================================
// Types
// =============================================================================

export interface NotificationDeliveryCreateDialogProps {
  readonly open: boolean;
  readonly notificationPublicId: string;
  readonly isPending?: boolean;
  readonly onSubmit: (
    notificationPublicId: string,
    channel: AdminNotificationChannel,
  ) => void;
  readonly onClose: () => void;
}

// =============================================================================
// Constants
// =============================================================================

const NOTIFICATION_CHANNELS: AdminNotificationChannel[] = [
  AdminNotificationChannel.IN_APP,
  AdminNotificationChannel.PUSH,
  AdminNotificationChannel.EMAIL,
  AdminNotificationChannel.SMS,
];

// =============================================================================
// Component
// =============================================================================

export function NotificationDeliveryCreateDialog({
  open,
  notificationPublicId,
  isPending = false,
  onSubmit,
  onClose,
}: NotificationDeliveryCreateDialogProps) {
  const [channel, setChannel] = useState<AdminNotificationChannel>(
    AdminNotificationChannel.IN_APP,
  );

  const handleClose = () => {
    if (isPending) return;

    setChannel(AdminNotificationChannel.IN_APP);
    onClose();
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (isPending || !notificationPublicId.trim()) return;

    onSubmit(notificationPublicId, channel);
  };

  return (
    <Dialog
      open={open}
      onOpenChange={(nextOpen) => {
        if (!nextOpen) handleClose();
      }}
      title="Create notification delivery"
      description="Choose the delivery channel for this notification."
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
            type="submit"
            form="notification-delivery-create-form"
            size="sm"
            disabled={
              isPending || !notificationPublicId.trim()
            }
            loading={isPending}
          >
            Create delivery
          </Button>
        </div>
      }
    >
      <form
        id="notification-delivery-create-form"
        onSubmit={handleSubmit}
        className="space-y-4"
      >
        <div className="space-y-1.5">
          <label
            htmlFor="notification-delivery-channel"
            className="text-sm font-medium text-[var(--foreground)]"
          >
            Delivery channel *
          </label>

          <select
            id="notification-delivery-channel"
            value={channel}
            onChange={(event) =>
              setChannel(
                event.target.value as AdminNotificationChannel,
              )
            }
            disabled={isPending}
            required
            className="w-full rounded-lg border border-[var(--border)] bg-[var(--surface)] px-3 py-2 text-sm text-[var(--foreground)] outline-none focus:border-[var(--primary)]"
          >
            {NOTIFICATION_CHANNELS.map((item) => (
              <option key={item} value={item}>
                {item.replace('_', ' ')}
              </option>
            ))}
          </select>
        </div>

        <p className="text-xs text-[var(--foreground-secondary)]">
          The delivery will be created under the selected notification.
          Its initial status is managed by the backend.
        </p>
      </form>
    </Dialog>
  );
}

export default NotificationDeliveryCreateDialog;
