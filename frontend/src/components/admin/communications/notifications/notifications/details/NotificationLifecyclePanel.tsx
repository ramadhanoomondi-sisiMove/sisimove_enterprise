// -----------------------------------------------------------------------------
// sisiMove — Admin Notification Lifecycle Panel
// -----------------------------------------------------------------------------

import type { AdminNotification } from '@/features/admin/communications/notifications/models/admin-notification.model';

import { cn } from '@/foundation/utils/cn';

import { NotificationFailureReason } from '../../shared/NotificationFailureReason';
import { NotificationLifecycleSummary } from '../../shared/NotificationLifecycleSummary';

export interface NotificationLifecyclePanelProps {
  readonly notification: AdminNotification;
  readonly className?: string;
}

export function NotificationLifecyclePanel({
  notification,
  className,
}: NotificationLifecyclePanelProps) {
  const hasLifecycleDates = Boolean(
    notification.sentAt ||
      notification.readAt ||
      notification.failedAt ||
      notification.cancelledAt,
  );

  return (
    <section
      className={cn('space-y-4', className)}
      aria-labelledby="notification-lifecycle-heading"
    >
      <div>
        <h3
          id="notification-lifecycle-heading"
          className="text-sm font-semibold text-[var(--foreground)]"
        >
          Lifecycle Information
        </h3>

        <p className="mt-1 text-xs text-[var(--muted-foreground)]">
          Recorded notification lifecycle transitions.
        </p>
      </div>

      <div className="space-y-4 rounded-lg border border-[var(--border)] p-4">
        {hasLifecycleDates ? (
          <NotificationLifecycleSummary
            sentAt={notification.sentAt}
            readAt={notification.readAt}
            failedAt={notification.failedAt}
            cancelledAt={notification.cancelledAt}
          />
        ) : (
          <p className="text-sm text-[var(--muted-foreground)]">
            No lifecycle timestamps have been recorded.
          </p>
        )}

        <NotificationFailureReason
          reason={notification.failureReason}
        />
      </div>
    </section>
  );
}

export default NotificationLifecyclePanel;