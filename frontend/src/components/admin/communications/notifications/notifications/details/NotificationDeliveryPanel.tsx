// -----------------------------------------------------------------------------
// sisiMove — Admin Notification Delivery Panel
// -----------------------------------------------------------------------------

import type { AdminNotification } from '@/features/admin/communications/notifications/models/admin-notification.model';

import { cn } from '@/foundation/utils/cn';

import { NotificationFailureReason } from '../../shared/NotificationFailureReason';
import { NotificationPublicId } from '../../shared/NotificationPublicId';

export interface NotificationDeliveryPanelProps {
  readonly notification: AdminNotification;
  readonly className?: string;
}

function formatDeliveryTimestamp(value?: string): string | null {
  if (!value) {
    return null;
  }

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return 'Invalid timestamp';
  }

  return new Intl.DateTimeFormat(undefined, {
    dateStyle: 'medium',
    timeStyle: 'short',
  }).format(date);
}

export function NotificationDeliveryPanel({
  notification,
  className,
}: NotificationDeliveryPanelProps) {
  const deliveries = notification.deliveries ?? [];

  return (
    <section
      className={cn('space-y-4', className)}
      aria-labelledby="notification-delivery-heading"
    >
      <div>
        <h3
          id="notification-delivery-heading"
          className="text-sm font-semibold text-[var(--foreground)]"
        >
          Delivery Records
        </h3>

        <p className="mt-1 text-xs text-[var(--muted-foreground)]">
          Delivery channels and individual delivery lifecycle states.
        </p>
      </div>

      {deliveries.length === 0 ? (
        <div className="rounded-lg border border-dashed border-[var(--border)] p-4">
          <p className="text-sm text-[var(--muted-foreground)]">
            No delivery records are associated with this notification.
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {deliveries.map((delivery) => {
            const sentAt = formatDeliveryTimestamp(delivery.sentAt);
            const deliveredAt = formatDeliveryTimestamp(
              delivery.deliveredAt,
            );
            const failedAt = formatDeliveryTimestamp(delivery.failedAt);
            const cancelledAt = formatDeliveryTimestamp(
              delivery.cancelledAt,
            );

            return (
              <article
                key={delivery.publicId}
                className="space-y-3 rounded-lg border border-[var(--border)] p-4"
              >
                <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
                  <div className="min-w-0 space-y-1">
                    <p className="text-xs font-medium text-[var(--muted-foreground)]">
                      Delivery ID
                    </p>

                    <NotificationPublicId
                      publicId={delivery.publicId}
                      className="break-all"
                    />
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-md border border-[var(--border)] px-2 py-1 text-xs font-medium text-[var(--foreground)]">
                      {delivery.channel}
                    </span>

                    <span className="rounded-md bg-[var(--surface)] px-2 py-1 text-xs font-medium text-[var(--foreground)]">
                      {delivery.status}
                    </span>
                  </div>
                </div>

                {delivery.providerReference && (
                  <div className="space-y-1">
                    <p className="text-xs text-[var(--muted-foreground)]">
                      Provider reference
                    </p>

                    <NotificationPublicId
                      publicId={delivery.providerReference}
                      className="break-all"
                    />
                  </div>
                )}

                {(sentAt || deliveredAt || failedAt || cancelledAt) && (
                  <dl className="grid grid-cols-1 gap-3 border-t border-[var(--border)] pt-3 sm:grid-cols-2">
                    {sentAt && (
                      <div className="space-y-1">
                        <dt className="text-xs text-[var(--muted-foreground)]">
                          Sent at
                        </dt>
                        <dd className="text-sm text-[var(--foreground)]">
                          {sentAt}
                        </dd>
                      </div>
                    )}

                    {deliveredAt && (
                      <div className="space-y-1">
                        <dt className="text-xs text-[var(--muted-foreground)]">
                          Delivered at
                        </dt>
                        <dd className="text-sm text-[var(--foreground)]">
                          {deliveredAt}
                        </dd>
                      </div>
                    )}

                    {failedAt && (
                      <div className="space-y-1">
                        <dt className="text-xs text-[var(--muted-foreground)]">
                          Failed at
                        </dt>
                        <dd className="text-sm text-[var(--foreground)]">
                          {failedAt}
                        </dd>
                      </div>
                    )}

                    {cancelledAt && (
                      <div className="space-y-1">
                        <dt className="text-xs text-[var(--muted-foreground)]">
                          Cancelled at
                        </dt>
                        <dd className="text-sm text-[var(--foreground)]">
                          {cancelledAt}
                        </dd>
                      </div>
                    )}
                  </dl>
                )}

                <NotificationFailureReason
                  reason={delivery.failureReason}
                />
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
}

export default NotificationDeliveryPanel;