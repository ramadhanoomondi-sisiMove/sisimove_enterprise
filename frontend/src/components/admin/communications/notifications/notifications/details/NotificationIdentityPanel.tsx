// -----------------------------------------------------------------------------
// sisiMove — Admin Notification Identity Panel
// -----------------------------------------------------------------------------

import type { AdminNotification } from '@/features/admin/communications/notifications/models/admin-notification.model';

import { cn } from '@/foundation/utils/cn';

import { NotificationPublicId } from '../../shared/NotificationPublicId';

export interface NotificationIdentityPanelProps {
  readonly notification: AdminNotification;
  readonly className?: string;
}

export function NotificationIdentityPanel({
  notification,
  className,
}: NotificationIdentityPanelProps) {
  return (
    <section
      className={cn('space-y-4', className)}
      aria-labelledby="notification-identity-heading"
    >
      <div>
        <h3
          id="notification-identity-heading"
          className="text-sm font-semibold text-[var(--foreground)]"
        >
          Notification Identity
        </h3>

        <p className="mt-1 text-xs text-[var(--muted-foreground)]">
          Unique identifier for this notification record.
        </p>
      </div>

      <div className="rounded-lg border border-[var(--border)] p-4">
        <dl className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="min-w-0 space-y-1">
            <dt className="text-xs font-medium text-[var(--muted-foreground)]">
              Notification ID
            </dt>

            <dd>
              <NotificationPublicId
                publicId={notification.publicId}
                className="break-all text-sm"
              />
            </dd>
          </div>

          <div className="min-w-0 space-y-1">
            <dt className="text-xs font-medium text-[var(--muted-foreground)]">
              Recipient ID
            </dt>

            <dd>
              <NotificationPublicId
                publicId={notification.recipientPublicId}
                className="break-all text-sm"
              />
            </dd>
          </div>
        </dl>
      </div>
    </section>
  );
}

export default NotificationIdentityPanel;