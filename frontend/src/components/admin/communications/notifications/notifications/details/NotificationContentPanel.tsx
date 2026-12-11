// -----------------------------------------------------------------------------
// sisiMove — Admin Notification Content Panel
// -----------------------------------------------------------------------------

import type { AdminNotification } from '@/features/admin/communications/notifications/models/admin-notification.model';

import { cn } from '@/foundation/utils/cn';

import { NotificationContent } from '../content';

export interface NotificationContentPanelProps {
  readonly notification: AdminNotification;
  readonly className?: string;
}

export function NotificationContentPanel({
  notification,
  className,
}: NotificationContentPanelProps) {
  return (
    <section
      className={cn('min-w-0 space-y-4', className)}
      aria-labelledby="notification-content-heading"
    >
      <div>
        <h3
          id="notification-content-heading"
          className="text-sm font-semibold text-[var(--foreground)]"
        >
          Notification Content
        </h3>

        <p className="mt-1 text-xs text-[var(--muted-foreground)]">
          Title and message body delivered to the recipient.
        </p>
      </div>

      <div className="rounded-lg border border-[var(--border)] p-4">
        <NotificationContent
          title={notification.title}
          body={notification.body}
        />
      </div>
    </section>
  );
}

export default NotificationContentPanel;