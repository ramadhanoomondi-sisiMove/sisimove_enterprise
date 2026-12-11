// -----------------------------------------------------------------------------
// sisiMove — Notification Timeline Item
// -----------------------------------------------------------------------------
//
// Responsibilities:
// - Render one notification activity event.
// - Present its title, optional description and timestamp.
// - Provide a consistent timeline marker.
// - Support the parent timeline connector.
// - Remain independent of API operations.
//
// -----------------------------------------------------------------------------

import { cn } from '@/foundation/utils/cn';

// =============================================================================
// Types
// =============================================================================

export interface NotificationTimelineItemProps {
  readonly title: string;
  readonly description?: string;
  readonly timestamp?: string;
  readonly timestampLabel?: string;
  readonly isLast?: boolean;
  readonly className?: string;
}

// =============================================================================
// Component
// =============================================================================

export function NotificationTimelineItem({
  title,
  description,
  timestamp,
  timestampLabel,
  isLast = false,
  className,
}: NotificationTimelineItemProps) {
  return (
    <li
      className={cn(
        'relative',
        'min-w-0',
        'pl-6',
        !isLast && 'pb-5',
        className,
      )}
    >
      {/* Timeline marker */}

      <span
        aria-hidden="true"
        className={cn(
          'absolute',
          '-left-[5px]',
          'top-1.5',
          'h-2.5',
          'w-2.5',
          'rounded-full',
          'bg-[var(--brand)]',
          'ring-4',
          'ring-[var(--surface)]',
        )}
      />

      {/* Event information */}

      <div className="flex min-w-0 flex-col gap-1">
        <h4 className="break-words text-sm font-medium text-[var(--foreground)]">
          {title}
        </h4>

        {description && (
          <p className="whitespace-pre-wrap break-words text-sm leading-5 text-[var(--foreground-secondary)]">
            {description}
          </p>
        )}

        {timestamp && (
          <time
            dateTime={timestamp}
            className="text-xs text-[var(--foreground-subtle)]"
          >
            {timestampLabel ?? timestamp}
          </time>
        )}
      </div>
    </li>
  );
}

export default NotificationTimelineItem;