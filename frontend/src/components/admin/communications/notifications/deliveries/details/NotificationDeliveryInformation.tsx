
/* -----------------------------------------------------------------------------
 * sisiMove — Admin Notification Delivery Information
 * -----------------------------------------------------------------------------
 *
 * Responsibilities:
 *
 * - Display the delivery record identity.
 * - Compose channel, provider, lifecycle and audit panels.
 * - Keep individual information sections reusable.
 * - Avoid data fetching and lifecycle mutations.
 *
 * -------------------------------------------------------------------------- */

import type {
  AdminNotificationDelivery,
} from '@/features/admin/communications/notifications/models';

import {
  NotificationPublicId,
} from '@/components/admin/communications/notifications/shared';

import {
  NotificationDeliveryChannelPanel,
} from './NotificationDeliveryChannelPanel';

import {
  NotificationDeliveryProviderPanel,
} from './NotificationDeliveryProviderPanel';

import {
  NotificationDeliveryLifecyclePanel,
} from './NotificationDeliveryLifecyclePanel';

import {
  NotificationDeliveryAuditInformation,
} from './NotificationDeliveryAuditInformation';

import {
  cn,
} from '@/foundation/utils/cn';

// =============================================================================
// Types
// =============================================================================

export interface NotificationDeliveryInformationProps {
  readonly delivery: AdminNotificationDelivery;
  readonly className?: string;
}

// =============================================================================
// Component
// =============================================================================

export function NotificationDeliveryInformation({
  delivery,
  className,
}: NotificationDeliveryInformationProps) {
  return (
    <div className={cn('space-y-6', className)}>

      {/* Delivery Identity */}

      <section
        aria-labelledby="notification-delivery-information-heading"
        className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-5"
      >
        <div className="space-y-1">
          <h2
            id="notification-delivery-information-heading"
            className="text-base font-semibold text-[var(--foreground)]"
          >
            Delivery Information
          </h2>

          <p className="text-xs text-[var(--foreground-secondary)]">
            Delivery record identity and communication details.
          </p>
        </div>

        <div className="mt-4 space-y-2">
          <span className="text-xs font-medium text-[var(--foreground-secondary)]">
            Delivery ID
          </span>

          <NotificationPublicId publicId={delivery.publicId} />
        </div>
      </section>

      {/* Channel and Provider */}

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <NotificationDeliveryChannelPanel
          channel={delivery.channel}
        />

        <NotificationDeliveryProviderPanel
          providerReference={delivery.providerReference}
        />
      </div>

      {/* Lifecycle */}

      <NotificationDeliveryLifecyclePanel
        delivery={delivery}
      />

      {/* Audit Information */}

      <NotificationDeliveryAuditInformation
        delivery={delivery}
      />

    </div>
  );
}

export default NotificationDeliveryInformation;
