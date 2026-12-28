
import type { HTMLAttributes } from 'react';

import { Activity } from 'lucide-react';

import { JourneyActivityTimelineItem } from '@/features/journey/manage/components/activity/JourneyActivityTimelineItem';

import type {
  ProviderJourneyActivityCollection,
} from '@/features/journey/manage/models/provider-journey-activity.model';

import { cn } from '@/foundation/utils/cn';

// -----------------------------------------------------------------------------
// Path: src/features/journey/manage/components/activity/JourneyActivityTimeline.tsx
// -----------------------------------------------------------------------------
//
// sisiMove — Journey Activity Timeline
//
// Responsibilities:
// - render the chronological Journey activity timeline;
// - sort activities using their occurrence timestamps;
// - handle API date strings and JavaScript Date instances;
// - provide an informative empty state.
//
// Architecture:
// - Presentation component.
// - Uses the existing activity timeline item.
// - Uses immutable sorting to preserve the original collection.
// - Does not duplicate activity models or API communication.
//
// -----------------------------------------------------------------------------

// =============================================================================
// Types
// =============================================================================

export interface JourneyActivityTimelineProps
  extends HTMLAttributes<HTMLDivElement> {
  readonly activities: ProviderJourneyActivityCollection;
}

// =============================================================================
// Helpers
// =============================================================================

/**
 * Resolve an activity timestamp safely.
 *
 * API responses commonly serialize Date values as ISO strings.
 */
function getActivityTimestamp(
  occurredAt: string | Date,
): number {
  const timestamp =
    occurredAt instanceof Date
      ? occurredAt.getTime()
      : new Date(occurredAt).getTime();

  return Number.isFinite(timestamp) ? timestamp : 0;
}

/**
 * Return activities in reverse chronological order.
 *
 * Invalid timestamps are placed at the beginning of the timeline.
 */
function sortActivities(
  activities: ProviderJourneyActivityCollection,
): ProviderJourneyActivityCollection {
  return [...activities].sort(
    (first, second) =>
      getActivityTimestamp(second.occurredAt) -
      getActivityTimestamp(first.occurredAt),
  );
}

// =============================================================================
// Component
// =============================================================================

export function JourneyActivityTimeline({
  activities,
  className,
  ...props
}: JourneyActivityTimelineProps) {
  // ---------------------------------------------------------------------------
  // Empty state
  // ---------------------------------------------------------------------------

  if (activities.length === 0) {
    return (
      <div
        className={cn(
          `
            flex flex-col items-center justify-center
            rounded-xl
            border border-dashed border-[var(--border)]
            bg-[var(--surface)]
            px-6 py-12
            text-center
          `,
          className,
        )}
        {...props}
      >
        <div
          className="
            mb-3 flex size-11 items-center justify-center
            rounded-full
            bg-[var(--brand-soft)]
          "
        >
          <Activity
            className="size-5 text-[var(--brand)]"
            aria-hidden="true"
          />
        </div>

        <h3 className="text-sm font-semibold text-[var(--foreground)]">
          No activity yet
        </h3>

        <p className="mt-1 max-w-sm text-sm text-[var(--foreground-secondary)]">
          Journey updates, booking changes, boarding events and messages will
          appear here when they occur.
        </p>
      </div>
    );
  }

  // ---------------------------------------------------------------------------
  // Chronological activity collection
  // ---------------------------------------------------------------------------

  const sortedActivities = sortActivities(activities);

  // ---------------------------------------------------------------------------
  // Timeline
  // ---------------------------------------------------------------------------

  return (
    <div
      className={cn('relative min-w-0', className)}
      aria-label="Journey activity timeline"
      {...props}
    >
      <ol className="relative space-y-0">
        {sortedActivities.map((activity, index) => (
          <li
            key={activity.publicId}
            className="relative min-w-0"
          >
            {index !== sortedActivities.length - 1 && (
              <span
                className="
                  absolute
                  left-[15px]
                  top-9
                  h-[calc(100%-1rem)]
                  w-px
                  bg-[var(--border)]
                "
                aria-hidden="true"
              />
            )}

            <JourneyActivityTimelineItem
              activity={activity}
            />
          </li>
        ))}
      </ol>
    </div>
  );
}

export default JourneyActivityTimeline;
