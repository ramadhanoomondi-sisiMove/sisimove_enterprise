// -----------------------------------------------------------------------------
// sisiMove — Notification Timeline
// -----------------------------------------------------------------------------
//
// Responsibilities:
// - Render an ordered collection of notification activity events.
// - Maintain the timeline connector.
// - Delegate individual event presentation.
// - Support an empty activity state.
// - Remain independent of API fetching and mutations.
//
// -----------------------------------------------------------------------------

import { cn } from '@/foundation/utils/cn';

import {
  NotificationTimelineItem,
} from './NotificationTimelineItem';

// =============================================================================
// Types
// =============================================================================

export interface NotificationTimelineEvent {
  readonly id: string;
  readonly title: string;
  readonly description?: string;
  readonly timestamp?: string;
  readonly timestampLabel?: string;
}

export interface NotificationTimelineProps {
  readonly events: readonly NotificationTimelineEvent[];
  readonly emptyMessage?: string;
  readonly className?: string;
}

// =============================================================================
// Component
// =============================================================================

export function NotificationTimeline({
  events,
  emptyMessage = 'No activity recorded.',
  className,
}: NotificationTimelineProps) {
  if (events.length === 0) {
    return (
      <div
        className={cn(
          'rounded-[var(--radius-md)]',
          'border',
          'border-dashed',
          'border-[var(--border)]',
          'px-4',
          'py-6',
          'text-center',
          'text-sm',
          'text-[var(--foreground-secondary)]',
          className,
        )}
      >
        {emptyMessage}
      </div>
    );
  }

  return (
    <ol
      aria-label="Notification activity timeline"
      className={cn(
        'ml-1',
        'border-l',
        'border-[var(--border)]',
        className,
      )}
    >
      {events.map((event, index) => (
        <NotificationTimelineItem
          key={event.id}
          title={event.title}
          description={event.description}
          timestamp={event.timestamp}
          timestampLabel={event.timestampLabel}
          isLast={index === events.length - 1}
        />
      ))}
    </ol>
  );
}

export default NotificationTimeline;