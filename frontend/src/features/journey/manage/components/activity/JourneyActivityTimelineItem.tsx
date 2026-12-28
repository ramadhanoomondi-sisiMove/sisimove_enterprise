
// -----------------------------------------------------------------------------
// Path: src/features/provider/journey-management/components/activity/JourneyActivityTimelineItem.tsx
// -----------------------------------------------------------------------------
//
// sisiMove — Journey Activity Timeline Item
//
// Responsibilities:
// - render one composed Journey activity entry;
// - display its title, description, type and occurrence time;
// - preserve the activity entry's original identity;
// - avoid inferring domain events from aggregate summaries.
//
// -----------------------------------------------------------------------------

import type {
  HTMLAttributes,
} from 'react';

import {
  Activity,
} from 'lucide-react';

import {
  Badge,
} from '@/components/ui/badge';

import {
  cn,
} from '@/foundation/utils/cn';

import {
  formatDateTime,
} from '@/foundation/formatters/date';

import type {
  ProviderJourneyActivityEntry,
} from '@/features/journey/manage/models/provider-journey-activity.model';

// =============================================================================
// Props
// =============================================================================

export interface JourneyActivityTimelineItemProps
  extends HTMLAttributes<HTMLDivElement> {
  readonly activity: ProviderJourneyActivityEntry;
}

// =============================================================================
// Helpers
// =============================================================================

function formatActivityType(type: string): string {
  const words = type
    .trim()
    .toLowerCase()
    .split('_')
    .filter(Boolean);

  if (words.length === 0) {
    return 'Activity';
  }

  return words
    .map(
      (word) =>
        word.charAt(0).toUpperCase() + word.slice(1),
    )
    .join(' ');
}

// =============================================================================
// Component
// =============================================================================

export function JourneyActivityTimelineItem({
  activity,
  className,
  ...props
}: JourneyActivityTimelineItemProps) {
  const description = activity.description?.trim();

  const activityType = formatActivityType(
    activity.type,
  );

  return (
    <div
      className={cn(
        'relative flex gap-4',
        className,
      )}
      data-activity-public-id={activity.publicId}
      {...props}
    >
      {/* Activity marker */}
      <div className="relative z-10 flex size-9 shrink-0 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--background)] text-[var(--foreground-muted)]">
        <Activity
          size={17}
          aria-hidden="true"
        />
      </div>

      {/* Activity content */}
      <div className="min-w-0 flex-1 pb-6">
        <div className="flex flex-wrap items-start justify-between gap-x-3 gap-y-2">
          <h3 className="text-sm font-semibold text-[var(--foreground)]">
            {activity.title}
          </h3>

          <Badge
            variant="outline"
            size="sm"
          >
            {activityType}
          </Badge>
        </div>

        {description && (
          <p className="mt-1 text-sm leading-6 text-[var(--foreground-muted)]">
            {description}
          </p>
        )}

        <time
          dateTime={activity.occurredAt.toISOString()}
          className="mt-2 block text-xs text-[var(--foreground-muted)]"
        >
          {formatDateTime(activity.occurredAt)}
        </time>
      </div>
    </div>
  );
}

export default JourneyActivityTimelineItem;
