
/* -----------------------------------------------------------------------------
 * sisiMove — Admin Notification Delivery Channel Panel
 * -----------------------------------------------------------------------------
 *
 * Responsibilities:
 *
 * - Display the delivery channel.
 * - Present the channel using the shared notification channel badge.
 * - Provide a consistent panel for delivery detail views.
 * - Keep channel presentation separate from delivery data fetching.
 *
 * -------------------------------------------------------------------------- */

import type {
  AdminNotificationChannel,
} from '@/features/admin/communications/notifications/models';

import {
  NotificationChannelBadge,
} from '@/components/admin/communications/notifications/shared';

import {
  cn,
} from '@/foundation/utils/cn';

// =============================================================================
// Types
// =============================================================================

export interface NotificationDeliveryChannelPanelProps {
  readonly channel: AdminNotificationChannel;
  readonly className?: string;
}

// =============================================================================
// Component
// =============================================================================

export function NotificationDeliveryChannelPanel({
  channel,
  className,
}: NotificationDeliveryChannelPanelProps) {
  return (
    <section
      aria-labelledby="notification-delivery-channel-heading"
      className={cn(
        'rounded-xl border border-[var(--border)]',
        'bg-[var(--surface)] p-5',
        className,
      )}
    >
      {/* Panel Header */}

      <div className="space-y-1">
        <h3
          id="notification-delivery-channel-heading"
          className="text-sm font-semibold text-[var(--foreground)]"
        >
          Delivery Channel
        </h3>

        <p className="text-xs text-[var(--foreground-secondary)]">
          The communication channel used for this delivery attempt.
        </p>
      </div>

      {/* Channel Information */}

      <div className="mt-4 flex items-center justify-between gap-3">
        <span className="text-sm text-[var(--foreground-secondary)]">
          Selected channel
        </span>

        <NotificationChannelBadge channel={channel} />
      </div>
    </section>
  );
}

export default NotificationDeliveryChannelPanel;
