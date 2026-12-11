
/* -----------------------------------------------------------------------------
 * sisiMove — Admin Notification Delivery Details
 * -----------------------------------------------------------------------------
 *
 * Responsibilities:
 *
 * - Provide the main delivery details view.
 * - Display delivery identity and notification context.
 * - Compose the delivery information component.
 * - Display the delivery activity timeline.
 * - Provide a consistent layout for delivery details.
 * - Keep data fetching and lifecycle mutations outside this component.
 *
 * -------------------------------------------------------------------------- */

import Link from 'next/link';

import type {
  AdminNotificationDelivery,
} from '@/features/admin/communications/notifications/models';

import {
  ADMIN_ROUTES,
} from '@/foundation/routing/admin-routes';

import {
  NotificationPublicId,
} from '@/components/admin/communications/notifications/shared';

import {
  NotificationDeliveryInformation,
} from './NotificationDeliveryInformation';

import {
  NotificationDeliveryTimeline,
} from '../activity/NotificationDeliveryTimeline';

import {
  cn,
} from '@/foundation/utils/cn';

// =============================================================================
// Types
// =============================================================================

export interface NotificationDeliveryDetailsProps {
  readonly delivery: AdminNotificationDelivery;
  readonly notificationPublicId: string;
  readonly notificationTitle: string;
  readonly recipientPublicId: string;
  readonly className?: string;
}

// =============================================================================
// Component
// =============================================================================

export function NotificationDeliveryDetails({
  delivery,
  notificationPublicId,
  notificationTitle,
  recipientPublicId,
  className,
}: NotificationDeliveryDetailsProps) {
  return (
    <div className={cn('space-y-6', className)}>

      {/* Page Header */}

      <header className="space-y-3">
        <div className="space-y-1">
          <p className="text-xs font-medium uppercase tracking-wide text-[var(--foreground-secondary)]">
            Notification Delivery
          </p>

          <h1 className="text-xl font-semibold text-[var(--foreground)]">
            Delivery Details
          </h1>

          <p className="text-sm text-[var(--foreground-secondary)]">
            Inspect the delivery record, provider information and lifecycle
            history.
          </p>
        </div>

        {/* Notification Context */}

        <div className="flex flex-col gap-3 rounded-xl border border-[var(--border)] bg-[var(--surface)] p-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="min-w-0 space-y-2">

            {/* Parent Notification */}

            <div className="space-y-1">
              <span className="text-xs text-[var(--foreground-secondary)]">
                Parent notification
              </span>

              <Link
                href={ADMIN_ROUTES.NOTIFICATION(notificationPublicId)}
                className="block truncate text-sm font-semibold text-[var(--foreground)] transition-colors hover:text-[var(--brand)]"
                title={notificationTitle}
              >
                {notificationTitle}
              </Link>

              <NotificationPublicId
                publicId={notificationPublicId}
              />
            </div>

            {/* Recipient */}

            <div className="space-y-1">
              <span className="text-xs text-[var(--foreground-secondary)]">
                Recipient
              </span>

              <NotificationPublicId
                publicId={recipientPublicId}
              />
            </div>
          </div>

          {/* Delivery Identity */}

          <div className="shrink-0 space-y-1 sm:text-right">
            <span className="text-xs text-[var(--foreground-secondary)]">
              Delivery ID
            </span>

            <NotificationPublicId
              publicId={delivery.publicId}
            />
          </div>
        </div>
      </header>

      {/* Delivery Information */}

      <NotificationDeliveryInformation
        delivery={delivery}
      />

      {/* Delivery Activity Timeline */}

      <NotificationDeliveryTimeline
        delivery={delivery}
      />

    </div>
  );
}

export default NotificationDeliveryDetails;
