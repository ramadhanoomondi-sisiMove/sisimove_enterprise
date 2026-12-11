
/* -----------------------------------------------------------------------------
 * sisiMove — Admin Notification Delivery Timeline
 * -----------------------------------------------------------------------------
 *
 * Responsibilities:
 *
 * - Build a timeline from delivery lifecycle timestamps.
 * - Display delivery creation and lifecycle events.
 * - Order events chronologically.
 * - Include failure information when a delivery fails.
 * - Reuse NotificationDeliveryTimelineItem.
 * - Keep timeline presentation separate from data fetching.
 *
 * -------------------------------------------------------------------------- */

import type {
  AdminNotificationDelivery,
} from '@/features/admin/communications/notifications/models';

import {
  cn,
} from '@/foundation/utils/cn';

import {
  NotificationDeliveryTimelineItem,
} from './NotificationDeliveryTimelineItem';

// =============================================================================
// Types
// =============================================================================

export interface NotificationDeliveryTimelineProps {
  readonly delivery: Pick<
    AdminNotificationDelivery,
    | 'createdAt'
    | 'sentAt'
    | 'deliveredAt'
    | 'failedAt'
    | 'cancelledAt'
    | 'failureReason'
  >;
  readonly className?: string;
}

interface NotificationDeliveryTimelineEvent {
  readonly id: string;
  readonly title: string;
  readonly description: string;
  readonly timestamp: string;
}

// =============================================================================
// Component
// =============================================================================

export function NotificationDeliveryTimeline({
  delivery,
  className,
}: NotificationDeliveryTimelineProps) {
  // ---------------------------------------------------------------------------
  // Build Lifecycle Events
  // ---------------------------------------------------------------------------

  const events: NotificationDeliveryTimelineEvent[] = [
    {
      id: 'created',
      title: 'Delivery Created',
      description: 'The notification delivery record was created.',
      timestamp: delivery.createdAt,
    },

    ...(delivery.sentAt
      ? [{
          id: 'sent',
          title: 'Delivery Sent',
          description: 'The delivery was submitted to the communication channel.',
          timestamp: delivery.sentAt,
        }]
      : []),

    ...(delivery.deliveredAt
      ? [{
          id: 'delivered',
          title: 'Delivery Confirmed',
          description: 'The delivery was confirmed as successfully delivered.',
          timestamp: delivery.deliveredAt,
        }]
      : []),

    ...(delivery.failedAt
      ? [{
          id: 'failed',
          title: 'Delivery Failed',
          description:
            delivery.failureReason?.trim() ||
            'The delivery attempt failed.',
          timestamp: delivery.failedAt,
        }]
      : []),

    ...(delivery.cancelledAt
      ? [{
          id: 'cancelled',
          title: 'Delivery Cancelled',
          description: 'The delivery was cancelled.',
          timestamp: delivery.cancelledAt,
        }]
      : []),
  ];

  // ---------------------------------------------------------------------------
  // Chronological Ordering
  // ---------------------------------------------------------------------------

  const chronologicalEvents = events
    .filter((event) => (
      Number.isFinite(Date.parse(event.timestamp))
    ))
    .sort(
      (first, second) =>
        Date.parse(first.timestamp) - Date.parse(second.timestamp),
    );

  // ---------------------------------------------------------------------------
  // Render
  // ---------------------------------------------------------------------------

  return (
    <section
      aria-labelledby="notification-delivery-timeline-heading"
      className={cn(
        'rounded-xl border border-[var(--border)]',
        'bg-[var(--surface)] p-5',
        className,
      )}
    >
      {/* Timeline Header */}

      <div className="space-y-1">
        <h3
          id="notification-delivery-timeline-heading"
          className="text-sm font-semibold text-[var(--foreground)]"
        >
          Delivery Activity
        </h3>

        <p className="text-xs text-[var(--foreground-secondary)]">
          Chronological history of delivery events.
        </p>
      </div>

      {/* Timeline Events */}

      {chronologicalEvents.length > 0 ? (
        <ol className="mt-5">
          {chronologicalEvents.map((event, index) => (
            <NotificationDeliveryTimelineItem
              key={event.id}
              title={event.title}
              description={event.description}
              timestamp={event.timestamp}
              isLast={index === chronologicalEvents.length - 1}
            />
          ))}
        </ol>
      ) : (
        <div className="mt-5 rounded-lg bg-[var(--background-subtle)] px-4 py-8 text-center">
          <p className="text-sm text-[var(--foreground-secondary)]">
            No delivery activity is available.
          </p>
        </div>
      )}
    </section>
  );
}

export default NotificationDeliveryTimeline;
