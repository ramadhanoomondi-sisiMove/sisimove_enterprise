
import type { HTMLAttributes } from 'react';

import { Activity } from 'lucide-react';

import { JourneyActivityTimelineItem } from '@/features/journey/manage/components/activity/JourneyActivityTimelineItem';
import type { ProviderJourneyActivityCollection } from '@/features/journey/manage/models/provider-journey-activity.model';
import { cn } from '@/foundation/utils/cn';

export interface JourneyActivityTimelineProps
  extends HTMLAttributes<HTMLDivElement> {
  readonly activities: ProviderJourneyActivityCollection;
}

export function JourneyActivityTimeline({
  activities,
  className,
  ...props
}: JourneyActivityTimelineProps) {
  if (activities.length === 0) {
    return (
      <div
        className={cn(
          'flex flex-col items-center justify-center rounded-xl border border-dashed border-[var(--border)] px-6 py-12 text-center',
          className,
        )}
        {...props}
      >
        <div className="mb-3 flex size-11 items-center justify-center rounded-full bg-[var(--muted)]">
          <Activity
            className="size-5 text-[var(--muted-foreground)]"
            aria-hidden="true"
          />
        </div>

        <h3 className="text-sm font-semibold text-[var(--foreground)]">
          No activity yet
        </h3>

        <p className="mt-1 max-w-sm text-sm text-[var(--muted-foreground)]">
          Journey updates, booking changes, boarding events and messages will
          appear here when they occur.
        </p>
      </div>
    );
  }

  return (
    <div
      className={cn('relative', className)}
      aria-label="Journey activity timeline"
      {...props}
    >
      <ol className="relative space-y-0">
        {activities.map((activity, index) => (
          <li
            key={activity.publicId}
            className="relative"
          >
            {index !== activities.length - 1 && (
              <span
                className="absolute left-[15px] top-9 h-[calc(100%-1rem)] w-px bg-[var(--border)]"
                aria-hidden="true"
              />
            )}

            <JourneyActivityTimelineItem activity={activity} />
          </li>
        ))}
      </ol>
    </div>
  );
}

export default JourneyActivityTimeline;
