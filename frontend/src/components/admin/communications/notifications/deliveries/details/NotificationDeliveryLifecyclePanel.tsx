
/* -----------------------------------------------------------------------------
 * sisiMove — Admin Notification Delivery Lifecycle Panel
 * -----------------------------------------------------------------------------
 *
 * Responsibilities:
 *
 * - Display the current delivery status.
 * - Present delivery lifecycle timestamps.
 * - Display failure information when available.
 * - Reuse shared notification presentation components.
 * - Keep lifecycle presentation separate from delivery mutations.
 *
 * -------------------------------------------------------------------------- */

import type {
  AdminNotificationDelivery,
} from '@/features/admin/communications/notifications/models';

import {
  NotificationDeliveryStatusBadge,
  NotificationLifecycleDate,
  NotificationFailureReason,
} from '@/components/admin/communications/notifications/shared';

import {
  cn,
} from '@/foundation/utils/cn';

// =============================================================================
// Types
// =============================================================================

export interface NotificationDeliveryLifecyclePanelProps {
  readonly delivery: Pick<
    AdminNotificationDelivery,
    | 'status'
    | 'sentAt'
    | 'deliveredAt'
    | 'failedAt'
    | 'cancelledAt'
    | 'failureReason'
  >;
  readonly className?: string;
}

// =============================================================================
// Component
// =============================================================================

export function NotificationDeliveryLifecyclePanel({
  delivery,
  className,
}: NotificationDeliveryLifecyclePanelProps) {
  return (
    <section
      aria-labelledby="notification-delivery-lifecycle-heading"
      className={cn(
        'rounded-xl border border-[var(--border)]',
        'bg-[var(--surface)] p-5',
        className,
      )}
    >
      {/* Panel Header */}

      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="space-y-1">
          <h3
            id="notification-delivery-lifecycle-heading"
            className="text-sm font-semibold text-[var(--foreground)]"
          >
            Delivery Lifecycle
          </h3>

          <p className="text-xs text-[var(--foreground-secondary)]">
            Current status and delivery event timestamps.
          </p>
        </div>

        <NotificationDeliveryStatusBadge status={delivery.status} />
      </div>

      {/* Lifecycle Timestamps */}

      <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
        <NotificationLifecycleDate
          label="Sent"
          value={delivery.sentAt}
        />

        <NotificationLifecycleDate
          label="Delivered"
          value={delivery.deliveredAt}
        />

        <NotificationLifecycleDate
          label="Failed"
          value={delivery.failedAt}
        />

        <NotificationLifecycleDate
          label="Cancelled"
          value={delivery.cancelledAt}
        />
      </div>

      {/* Failure Information */}

      {delivery.failureReason?.trim() && (
        <div className="mt-5 border-t border-[var(--border)] pt-4">
          <h4 className="mb-2 text-xs font-semibold text-[var(--foreground)]">
            Failure Information
          </h4>

          <NotificationFailureReason
            reason={delivery.failureReason}
          />
        </div>
      )}
    </section>
  );
}

export default NotificationDeliveryLifecyclePanel;
