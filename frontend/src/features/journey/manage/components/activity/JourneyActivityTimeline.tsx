
'use client';

import { useMemo } from 'react';

import {
  JourneyActivityTimelineItem,
} from './JourneyActivityTimelineItem';

import type {
  ProviderJourneyActivityEntry,
} from '../../models/provider-journey-activity.model';

export interface JourneyActivityTimelineProps {
  readonly activities: readonly ProviderJourneyActivityEntry[];
  readonly emptyMessage?: string;
  readonly className?: string;
}

export function JourneyActivityTimeline({
  activities,
  emptyMessage = 'No activity has been recorded for this journey yet.',
  className,
}: JourneyActivityTimelineProps) {
  const sortedActivities = useMemo(
    () =>
      [...activities].sort(
        (left, right) =>
          left.occurredAt.getTime() - right.occurredAt.getTime(),
      ),
    [activities],
  );

  if (sortedActivities.length === 0) {
    return (
      <div
        role="status"
        className={[
          'rounded-xl border border-dashed border-border',
          'px-4 py-8 text-center',
          'text-sm text-muted-foreground',
          className,
        ]
          .filter(Boolean)
          .join(' ')}
      >
        {emptyMessage}
      </div>
    );
  }

  return (
    <ol
      aria-label="Journey activity timeline"
      className={[
        'flex flex-col',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
    >
      {sortedActivities.map((activity, index) => (
        <JourneyActivityTimelineItem
          key={activity.publicId}
          activity={activity}
          isLast={index === sortedActivities.length - 1}
        />
      ))}
    </ol>
  );
}
