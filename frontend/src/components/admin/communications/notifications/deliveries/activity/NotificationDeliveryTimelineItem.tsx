
/* -----------------------------------------------------------------------------
 * sisiMove — Admin Notification Delivery Timeline Item
 * -----------------------------------------------------------------------------
 *
 * Responsibilities:
 *
 * - Render one delivery lifecycle event.
 * - Display the event title and description.
 * - Display the event timestamp.
 * - Visually distinguish the event on the timeline.
 * - Keep individual event presentation reusable.
 *
 * -------------------------------------------------------------------------- */

import {
  cn,
} from '@/foundation/utils/cn';

// =============================================================================
// Types
// =============================================================================

export interface NotificationDeliveryTimelineItemProps {
  readonly title: string;
  readonly description?: string;
  readonly timestamp: string;
  readonly isLast?: boolean;
  readonly className?: string;
}

// =============================================================================
// Component
// =============================================================================

export function NotificationDeliveryTimelineItem({
  title,
  description,
  timestamp,
  isLast = false,
  className,
}: NotificationDeliveryTimelineItemProps) {
  return (
    <li
      className={cn(
        'relative flex gap-4',
        !isLast && 'pb-6',
        className,
      )}
    >
      {/* Timeline Connector */}

      <div className="relative flex shrink-0 flex-col items-center">
        <span
          aria-hidden="true"
          className="relative z-10 mt-1.5 h-3 w-3 rounded-full border-2 border-[var(--brand)] bg-[var(--surface)]"
        />

        {!isLast && (
          <span
            aria-hidden="true"
            className="absolute top-4 h-full w-px bg-[var(--border)]"
          />
        )}
      </div>

      {/* Event Content */}

      <div className="min-w-0 flex-1 space-y-1">
        <div className="flex flex-col gap-1 sm:flex-row sm:items-start sm:justify-between">
          <h4 className="text-sm font-semibold text-[var(--foreground)]">
            {title}
          </h4>

          <time
            dateTime={timestamp}
            className="shrink-0 text-xs text-[var(--foreground-secondary)]"
          >
            {timestamp}
          </time>
        </div>

        {description && (
          <p className="text-sm leading-relaxed text-[var(--foreground-secondary)]">
            {description}
          </p>
        )}
      </div>
    </li>
  );
}

export default NotificationDeliveryTimelineItem;
