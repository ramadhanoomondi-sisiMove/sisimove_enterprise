// -----------------------------------------------------------------------------
// sisiMove — Admin Notification Audit Information
// -----------------------------------------------------------------------------

import type { AdminNotification } from '@/features/admin/communications/notifications/models/admin-notification.model';

import { cn } from '@/foundation/utils/cn';

export interface NotificationAuditInformationProps {
  readonly notification: AdminNotification;
  readonly className?: string;
}

function formatAuditTimestamp(value: string): string {
  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return 'Invalid timestamp';
  }

  return new Intl.DateTimeFormat(undefined, {
    dateStyle: 'medium',
    timeStyle: 'short',
  }).format(date);
}

export function NotificationAuditInformation({
  notification,
  className,
}: NotificationAuditInformationProps) {
  const auditItems = [
    {
      label: 'Created at',
      value: formatAuditTimestamp(notification.createdAt),
    },
    {
      label: 'Last updated at',
      value: formatAuditTimestamp(notification.updatedAt),
    },
  ];

  return (
    <section
      className={cn('space-y-4', className)}
      aria-labelledby="notification-audit-heading"
    >
      <div>
        <h3
          id="notification-audit-heading"
          className="text-sm font-semibold text-[var(--foreground)]"
        >
          Audit Information
        </h3>

        <p className="mt-1 text-xs text-[var(--muted-foreground)]">
          Notification record creation and modification timestamps.
        </p>
      </div>

      <dl className="space-y-3 rounded-lg border border-[var(--border)] p-4">
        {auditItems.map((item) => (
          <div
            key={item.label}
            className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between"
          >
            <dt className="text-xs text-[var(--muted-foreground)]">
              {item.label}
            </dt>

            <dd className="text-sm text-[var(--foreground)]">
              {item.value}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

export default NotificationAuditInformation;