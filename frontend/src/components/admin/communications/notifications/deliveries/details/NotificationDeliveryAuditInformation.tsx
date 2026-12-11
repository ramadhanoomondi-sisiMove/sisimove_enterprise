
/* -----------------------------------------------------------------------------
 * sisiMove — Admin Notification Delivery Audit Information
 * -----------------------------------------------------------------------------
 *
 * Responsibilities:
 *
 * - Display when the delivery record was created.
 * - Display when the delivery record was last updated.
 * - Reuse shared notification date formatting.
 * - Keep audit information presentation separate from data fetching.
 *
 * -------------------------------------------------------------------------- */

import type {
  AdminNotificationDelivery,
} from '@/features/admin/communications/notifications/models';

import {
  NotificationDateTime,
} from '@/components/admin/communications/notifications/shared';

import {
  cn,
} from '@/foundation/utils/cn';

// =============================================================================
// Types
// =============================================================================

export interface NotificationDeliveryAuditInformationProps {
  readonly delivery: Pick<
    AdminNotificationDelivery,
    'createdAt' | 'updatedAt'
  >;
  readonly className?: string;
}

// =============================================================================
// Component
// =============================================================================

export function NotificationDeliveryAuditInformation({
  delivery,
  className,
}: NotificationDeliveryAuditInformationProps) {
  return (
    <section
      aria-labelledby="notification-delivery-audit-heading"
      className={cn(
        'rounded-xl border border-[var(--border)]',
        'bg-[var(--surface)] p-5',
        className,
      )}
    >
      {/* Panel Header */}

      <div className="space-y-1">
        <h3
          id="notification-delivery-audit-heading"
          className="text-sm font-semibold text-[var(--foreground)]"
        >
          Audit Information
        </h3>

        <p className="text-xs text-[var(--foreground-secondary)]">
          Record creation and modification history.
        </p>
      </div>

      {/* Audit Timestamps */}

      <dl className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="space-y-1">
          <dt className="text-xs font-medium text-[var(--foreground-secondary)]">
            Created
          </dt>

          <dd className="text-sm text-[var(--foreground)]">
            <NotificationDateTime value={delivery.createdAt} />
          </dd>
        </div>

        <div className="space-y-1">
          <dt className="text-xs font-medium text-[var(--foreground-secondary)]">
            Last updated
          </dt>

          <dd className="text-sm text-[var(--foreground)]">
            <NotificationDateTime value={delivery.updatedAt} />
          </dd>
        </div>
      </dl>
    </section>
  );
}

export default NotificationDeliveryAuditInformation;
