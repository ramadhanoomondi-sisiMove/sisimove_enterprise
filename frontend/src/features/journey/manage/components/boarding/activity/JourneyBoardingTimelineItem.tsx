
'use client';

import type {
  ProviderJourneyBoardingEvent,
} from '../../../models/provider-journey-boarding-event.model';

export interface JourneyBoardingTimelineItemProps {
  readonly event: ProviderJourneyBoardingEvent;
  readonly isLast?: boolean;
}

interface EventPresentation {
  readonly title: string;
  readonly description: string;
  readonly icon: string;
}

const EVENT_PRESENTATIONS: Record<string, EventPresentation> = {
  BOARDING_OPENED: {
    title: 'Boarding opened',
    description: 'The boarding process was opened.',
    icon: '↗',
  },
  PROVIDER_BOARDED: {
    title: 'Provider boarded',
    description: 'The provider was confirmed as boarded.',
    icon: '✓',
  },
  PASSENGER_BOARDED: {
    title: 'Passenger boarded',
    description: 'A passenger was confirmed as boarded.',
    icon: '✓',
  },
  PASSENGER_NO_SHOW: {
    title: 'Passenger marked as no-show',
    description: 'A passenger was recorded as not having boarded.',
    icon: '!',
  },
  BOARDING_WITHDRAWN: {
    title: 'Participant withdrawn',
    description: 'A participant was withdrawn from boarding.',
    icon: '↩',
  },
  PARTICIPANT_REMOVED: {
    title: 'Participant removed',
    description: 'A participant was removed from boarding.',
    icon: '−',
  },
  JOURNEY_STARTED: {
    title: 'Journey started',
    description: 'The journey was marked as started.',
    icon: '▶',
  },
  BOARDING_CANCELLED: {
    title: 'Boarding cancelled',
    description: 'The boarding process was cancelled.',
    icon: '×',
  },
};

function getEventPresentation(
  eventType: string,
): EventPresentation {
  return EVENT_PRESENTATIONS[eventType] ?? {
    title: formatEventType(eventType),
    description: 'A boarding activity event was recorded.',
    icon: '•',
  };
}

function formatEventType(value: string): string {
  const formatted = value
    .trim()
    .toLowerCase()
    .replace(/[_-]+/g, ' ')
    .replace(/\s+/g, ' ');

  if (!formatted) {
    return 'Boarding activity';
  }

  return formatted.charAt(0).toUpperCase() + formatted.slice(1);
}

function formatTimestamp(value: Date): string {
  if (!(value instanceof Date) || Number.isNaN(value.getTime())) {
    return 'Time unavailable';
  }

  return new Intl.DateTimeFormat(undefined, {
    dateStyle: 'medium',
    timeStyle: 'short',
  }).format(value);
}

function getEventReference(
  event: ProviderJourneyBoardingEvent,
): string | null {
  if (event.memberPublicId) {
    return `Member: ${event.memberPublicId}`;
  }

  if (event.bookingPublicId) {
    return `Booking: ${event.bookingPublicId}`;
  }

  return null;
}

export function JourneyBoardingTimelineItem({
  event,
  isLast = false,
}: JourneyBoardingTimelineItemProps) {
  const presentation = getEventPresentation(event.type);
  const eventReference = getEventReference(event);

  return (
    <li className="relative flex gap-3 pb-6 last:pb-0">
      {!isLast && (
        <span
          aria-hidden="true"
          className="absolute left-[17px] top-9 h-[calc(100%-1.75rem)] w-px bg-[var(--border)]"
        />
      )}

      <span
        aria-hidden="true"
        className="relative z-10 flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--background)] text-sm font-semibold text-[var(--foreground-secondary)]"
      >
        {presentation.icon}
      </span>

      <div className="min-w-0 flex-1 pt-0.5">
        <div className="flex flex-wrap items-start justify-between gap-x-3 gap-y-1">
          <h3 className="text-sm font-semibold text-[var(--foreground)]">
            {presentation.title}
          </h3>

          <time
            dateTime={event.occurredAt.toISOString()}
            className="shrink-0 text-xs text-[var(--foreground-muted)]"
          >
            {formatTimestamp(event.occurredAt)}
          </time>
        </div>

        <p className="mt-1 text-sm text-[var(--foreground-secondary)]">
          {presentation.description}
        </p>

        {eventReference && (
          <p className="mt-2 break-all text-xs text-[var(--foreground-muted)]">
            {eventReference}
          </p>
        )}

        {event.actorPublicId && (
          <p className="mt-1 break-all text-xs text-[var(--foreground-muted)]">
            Recorded by: {event.actorPublicId}
          </p>
        )}
      </div>
    </li>
  );
}

export default JourneyBoardingTimelineItem;
