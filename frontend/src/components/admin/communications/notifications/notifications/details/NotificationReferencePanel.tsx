// -----------------------------------------------------------------------------
// sisiMove — Admin Notification Reference Panel
// -----------------------------------------------------------------------------

import type { AdminNotification } from '@/features/admin/communications/notifications/models/admin-notification.model';

import { cn } from '@/foundation/utils/cn';

import { NotificationResourceReference } from '../../shared/NotificationResourceReference';

export interface NotificationReferencePanelProps {
  readonly notification: AdminNotification;
  readonly className?: string;
}

export function NotificationReferencePanel({
  notification,
  className,
}: NotificationReferencePanelProps) {
  const hasReference = Boolean(
    notification.referenceType || notification.referencePublicId,
  );

  return (
    <section
      className={cn('space-y-4', className)}
      aria-labelledby="notification-reference-heading"
    >
      <div>
        <h3
          id="notification-reference-heading"
          className="text-sm font-semibold text-[var(--foreground)]"
        >
          Resource Reference
        </h3>

        <p className="mt-1 text-xs text-[var(--muted-foreground)]">
          Domain resource associated with this notification.
        </p>
      </div>

      <div className="min-h-20 rounded-lg border border-[var(--border)] p-4">
        {hasReference ? (
          <NotificationResourceReference
            referenceType={notification.referenceType}
            referencePublicId={notification.referencePublicId}
          />
        ) : (
          <p className="text-sm text-[var(--muted-foreground)]">
            No resource reference is associated with this notification.
          </p>
        )}
      </div>
    </section>
  );
}

export default NotificationReferencePanel;