
'use client';

import {
  JourneyActivityTimeline,
} from './JourneyActivityTimeline';

import {
  JourneyActivitySkeleton,
} from './JourneyActivitySkeleton';

import {
  useProviderJourneyActivity,
} from '../../hooks/useProviderJourneyActivity';

export interface JourneyActivityProps {
  readonly journeyPublicId: string;
  readonly enabled?: boolean;
  readonly staleTime?: number;
  readonly className?: string;
}

export function JourneyActivity({
  journeyPublicId,
  enabled = true,
  staleTime,
  className,
}: JourneyActivityProps) {
  const {
    activities,
    summary,
    isLoading,
    isFetching,
    isError,
    error,
    refetch,
  } = useProviderJourneyActivity(journeyPublicId, {
    enabled,
    staleTime,
  });

  return (
    <section
      aria-label="Journey activity"
      className={[
        'flex flex-col gap-6',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
    >
      <header className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h2 className="text-lg font-semibold tracking-tight">
            Journey Activity
          </h2>

          <p className="mt-1 text-sm text-muted-foreground">
            A timeline of activity associated with this journey.
          </p>
        </div>

        <button
          type="button"
          onClick={() => void refetch()}
          disabled={isFetching}
          className={[
            'rounded-lg border border-border px-3 py-2',
            'text-sm font-medium transition-colors',
            'hover:bg-muted',
            'focus-visible:outline-none focus-visible:ring-2',
            'focus-visible:ring-ring focus-visible:ring-offset-2',
            'disabled:cursor-not-allowed disabled:opacity-60',
          ].join(' ')}
        >
          {isFetching ? 'Refreshing...' : 'Refresh'}
        </button>
      </header>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        <SummaryItem
          label="Bookings"
          value={summary.associatedBookingsCount}
        />

        <SummaryItem
          label="Participants"
          value={summary.participantsCount}
        />

        <SummaryItem
          label="Messages"
          value={summary.messagesCount}
        />

        <SummaryItem
          label="Unread messages"
          value={summary.unreadMessagesCount}
        />
      </div>

      {isError && (
        <div
          role="alert"
          className="rounded-lg border border-destructive/30 bg-destructive/5 p-4 text-sm text-destructive"
        >
          {error?.message || 'Unable to load journey activity.'}
        </div>
      )}

      {isLoading ? (
        <JourneyActivitySkeleton />
      ) : (
        <JourneyActivityTimeline activities={activities} />
      )}
    </section>
  );
}

interface SummaryItemProps {
  readonly label: string;
  readonly value: number;
}

function SummaryItem({
  label,
  value,
}: SummaryItemProps) {
  return (
    <div className="rounded-xl border border-border bg-card p-4">
      <p className="text-xs font-medium text-muted-foreground">
        {label}
      </p>

      <p className="mt-2 text-xl font-semibold tabular-nums">
        {value}
      </p>
    </div>
  );
}
