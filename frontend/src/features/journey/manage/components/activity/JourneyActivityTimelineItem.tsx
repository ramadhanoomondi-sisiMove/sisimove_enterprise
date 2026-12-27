
'use client';

import type {
  ProviderJourneyActivityEntry,
} from '../../models/provider-journey-activity.model';

export interface JourneyActivityTimelineItemProps {
  readonly activity: ProviderJourneyActivityEntry;
  readonly isLast?: boolean;
  readonly className?: string;
}

function formatActivityDate(date: Date): string {
  if (
    !(date instanceof Date) ||
    Number.isNaN(date.getTime())
  ) {
    return 'Date unavailable';
  }

  return date.toLocaleString();
}

export function JourneyActivityTimelineItem({
  activity,
  isLast = false,
  className,
}: JourneyActivityTimelineItemProps) {
  return (
    <li
      className={[
        'relative flex gap-4',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
    >
      <div className="relative flex w-5 shrink-0 justify-center">
        <span
          aria-hidden="true"
          className="mt-1.5 h-2.5 w-2.5 rounded-full border-2 border-primary bg-background"
        />

        {!isLast && (
          <span
            aria-hidden="true"
            className="absolute top-5 bottom-0 w-px bg-border"
          />
        )}
      </div>

      <div className="min-w-0 flex-1 pb-6">
        <div className="flex flex-wrap items-start justify-between gap-2">
          <h3 className="text-sm font-semibold text-foreground">
            {activity.title}
          </h3>

          <time
            dateTime={
              activity.occurredAt instanceof Date &&
              !Number.isNaN(activity.occurredAt.getTime())
                ? activity.occurredAt.toISOString()
                : undefined
            }
            className="shrink-0 text-xs text-muted-foreground"
          >
            {formatActivityDate(activity.occurredAt)}
          </time>
        </div>

        {activity.description && (
          <p className="mt-1 whitespace-pre-wrap break-words text-sm text-muted-foreground">
            {activity.description}
          </p>
        )}

        <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-muted-foreground">
          <span>{activity.type}</span>

          {activity.actorPublicId && (
            <span className="break-all">
              Actor: {activity.actorPublicId}
            </span>
          )}
        </div>
      </div>
    </li>
  );
}
