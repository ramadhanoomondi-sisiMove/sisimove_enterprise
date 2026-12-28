
'use client';

import type {
  ProviderJourneyBoardingEvent,
} from '../../../models/provider-journey-boarding-event.model';

import { JourneyBoardingTimelineItem } from './JourneyBoardingTimelineItem';

export interface JourneyBoardingTimelineProps {
  readonly events: readonly ProviderJourneyBoardingEvent[];
  readonly isLoading?: boolean;
  readonly error?: string | null;
  readonly emptyMessage?: string;
  readonly className?: string;
}

/**
 * Converts an API date value into a safe timestamp.
 *
 * API responses commonly serialize Date values as ISO strings.
 * Both representations are supported here.
 */
function getEventTimestamp(
  event: ProviderJourneyBoardingEvent,
): number {
  const occurredAt = event.occurredAt;

  const timestamp =
    occurredAt instanceof Date
      ? occurredAt.getTime()
      : new Date(occurredAt).getTime();

  return Number.isFinite(timestamp) ? timestamp : 0;
}

/**
 * Returns a new array sorted by occurrence time, newest first.
 *
 * Invalid timestamps sort to the end of the timeline.
 * The original events array is never mutated.
 */
function sortEvents(
  events: readonly ProviderJourneyBoardingEvent[],
): ProviderJourneyBoardingEvent[] {
  return [...events].sort(
    (left, right) =>
      getEventTimestamp(right) - getEventTimestamp(left),
  );
}

export function JourneyBoardingTimeline({
  events,
  isLoading = false,
  error = null,
  emptyMessage = 'No boarding activity has been recorded yet.',
  className,
}: JourneyBoardingTimelineProps) {
  const sortedEvents = sortEvents(events);

  return (
    <section
      aria-labelledby="journey-boarding-timeline-title"
      className={className}
    >
      <header className="mb-4 flex items-center justify-between gap-3">
        <div>
          <h2
            id="journey-boarding-timeline-title"
            className="text-base font-semibold text-[var(--foreground)]"
          >
            Boarding activity
          </h2>

          <p className="mt-1 text-sm text-[var(--foreground-secondary)]">
            A chronological record of boarding operations.
          </p>
        </div>

        <span className="shrink-0 rounded-full bg-[var(--background-subtle)] px-2.5 py-1 text-xs font-medium text-[var(--foreground-secondary)]">
          {events.length} {events.length === 1 ? 'event' : 'events'}
        </span>
      </header>

      {isLoading ? (
        <div
          className="space-y-4"
          aria-label="Loading boarding activity"
          aria-busy="true"
        >
          {Array.from({ length: 3 }).map((_, index) => (
            <div key={index} className="flex gap-3">
              <div className="mt-1 h-9 w-9 shrink-0 animate-pulse rounded-full bg-[var(--background-subtle)]" />

              <div className="min-w-0 flex-1 space-y-2 py-1">
                <div className="h-4 w-2/5 animate-pulse rounded bg-[var(--background-subtle)]" />
                <div className="h-3 w-3/5 animate-pulse rounded bg-[var(--background-subtle)]" />
                <div className="h-3 w-1/4 animate-pulse rounded bg-[var(--background-subtle)]" />
              </div>
            </div>
          ))}
        </div>
      ) : error ? (
        <div
          role="alert"
          className="rounded-lg border border-[var(--destructive)]/30 bg-[var(--surface)] p-4"
        >
          <p className="text-sm font-medium text-[var(--destructive)]">
            Unable to load boarding activity
          </p>

          <p className="mt-1 text-sm text-[var(--foreground-secondary)]">
            {error}
          </p>
        </div>
      ) : sortedEvents.length === 0 ? (
        <div className="rounded-lg border border-dashed border-[var(--border)] px-4 py-8 text-center">
          <p className="text-sm text-[var(--foreground-secondary)]">
            {emptyMessage}
          </p>
        </div>
      ) : (
        <ol
          className="relative"
          aria-label="Boarding activity timeline"
        >
          {sortedEvents.map((event, index) => (
            <JourneyBoardingTimelineItem
              key={event.publicId}
              event={event}
              isLast={index === sortedEvents.length - 1}
            />
          ))}
        </ol>
      )}
    </section>
  );
}

export default JourneyBoardingTimeline;
