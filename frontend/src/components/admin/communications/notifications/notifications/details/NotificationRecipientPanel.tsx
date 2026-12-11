// -----------------------------------------------------------------------------
// sisiMove — Admin Notification Recipient Panel
// -----------------------------------------------------------------------------

import type { AdminNotification } from '@/features/admin/communications/notifications/models/admin-notification.model';

import { cn } from '@/foundation/utils/cn';

import { NotificationRecipientSummary } from '../../shared/NotificationRecipientSummary';

export interface NotificationRecipientPanelProps {
  readonly notification: AdminNotification;
  readonly className?: string;
}

export function NotificationRecipientPanel({
  notification,
  className,
}: NotificationRecipientPanelProps) {
  return (
    <section
      className={cn('space-y-4', className)}
      aria-labelledby="notification-recipient-heading"
    >
      <div>
        <h3
          id="notification-recipient-heading"
          className="text-sm font-semibold text-[var(--foreground)]"
        >
          Recipient Information
        </h3>

        <p className="mt-1 text-xs text-[var(--muted-foreground)]">
          Notification recipient and associated delivery count.
        </p>
      </div>

      <div className="rounded-lg border border-[var(--border)] p-4">
        <NotificationRecipientSummary
          recipientPublicId={notification.recipientPublicId}
          deliveryCount={notification.deliveryCount}
          hasDeliveries={notification.hasDeliveries}
        />
      </div>
    </section>
  );
}

export default NotificationRecipientPanel;