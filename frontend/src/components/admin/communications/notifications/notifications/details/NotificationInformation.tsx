// -----------------------------------------------------------------------------
// sisiMove — Admin Notification Information
// -----------------------------------------------------------------------------

import type { AdminNotification } from '@/features/admin/communications/notifications/models/admin-notification.model';

import { cn } from '@/foundation/utils/cn';

import { NotificationMetadata } from '../../shared/NotificationMetadata';

export interface NotificationInformationProps {
  readonly notification: AdminNotification;
  readonly className?: string;
}

export function NotificationInformation({
  notification,
  className,
}: NotificationInformationProps) {
  return (
    <section
      className={cn('space-y-3', className)}
      aria-labelledby="notification-information-heading"
    >
      <div>
        <h3
          id="notification-information-heading"
          className="text-sm font-semibold text-[var(--foreground)]"
        >
          Notification Information
        </h3>

        <p className="mt-1 text-xs text-[var(--muted-foreground)]">
          Category, priority, lifecycle status, and creation date.
        </p>
      </div>

      <NotificationMetadata
        type={notification.type}
        priority={notification.priority}
        status={notification.status}
        createdAt={notification.createdAt}
      />
    </section>
  );
}

export default NotificationInformation;