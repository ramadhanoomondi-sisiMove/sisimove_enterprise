// -----------------------------------------------------------------------------
// sisiMove — Admin Notification Event Panel
// -----------------------------------------------------------------------------

import type { AdminNotification } from '@/features/admin/communications/notifications/models/admin-notification.model';

import { cn } from '@/foundation/utils/cn';

import { NotificationEventReference } from '../../shared/NotificationEventReference';

export interface NotificationEventPanelProps {
  readonly notification: AdminNotification;
  readonly className?: string;
}

export function NotificationEventPanel({
  notification,
  className,
}: NotificationEventPanelProps) {
  const hasEvent = Boolean(
    notification.eventType || notification.eventPublicId,
  );

  return (
    <section
      className={cn('space-y-4', className)}
      aria-labelledby="notification-event-heading"
    >
      <div>
        <h3
          id="notification-event-heading"
          className="text-sm font-semibold text-[var(--foreground)]"
        >
          Source Event
        </h3>

        <p className="mt-1 text-xs text-[var(--muted-foreground)]">
          Event that originated or triggered this notification.
        </p>
      </div>

      <div className="min-h-20 rounded-lg border border-[var(--border)] p-4">
        {hasEvent ? (
          <NotificationEventReference
            eventType={notification.eventType}
            eventPublicId={notification.eventPublicId}
          />
        ) : (
          <p className="text-sm text-[var(--muted-foreground)]">
            No source event is associated with this notification.
          </p>
        )}
      </div>
    </section>
  );
}

export default NotificationEventPanel;