
'use client';

import type { HTMLAttributes } from 'react';
import type { LucideIcon } from 'lucide-react';

import {
  Activity,
  CalendarDays,
  MessageSquare,
  RefreshCw,
  Users,
} from 'lucide-react';

import { useProviderJourneyActivity } from '@/features/journey/manage/hooks/useProviderJourneyActivity';
import { cn } from '@/foundation/utils/cn';

import JourneyActivitySkeleton from './JourneyActivitySkeleton';
import JourneyActivityTimeline from './JourneyActivityTimeline';

export interface JourneyActivityProps
  extends HTMLAttributes<HTMLDivElement> {
  readonly journeyPublicId: string;
}

interface ActivityMetricProps {
  readonly label: string;
  readonly value: number;
  readonly icon: LucideIcon;
}

function ActivityMetric({
  label,
  value,
  icon: Icon,
}: ActivityMetricProps) {
  return (
    <div className="rounded-xl border border-[var(--border)] bg-[var(--card)] p-4">
      <div className="flex items-center justify-between gap-3">
        <p className="text-sm text-[var(--muted-foreground)]">
          {label}
        </p>

        <Icon
          className="size-4 text-[var(--muted-foreground)]"
          aria-hidden={true}
        />
      </div>

      <p className="mt-2 text-2xl font-semibold tabular-nums text-[var(--foreground)]">
        {value}
      </p>
    </div>
  );
}

export function JourneyActivity({
  journeyPublicId,
  className,
  ...props
}: JourneyActivityProps) {
  const {
    summary,
    activities,
    isLoading,
    isFetching,
    isError,
    error,
    refetch,
  } = useProviderJourneyActivity(journeyPublicId);

  if (isLoading) {
    return (
      <div
        className={cn('space-y-6', className)}
        aria-busy={true}
        {...props}
      >
        <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
          {Array.from({ length: 4 }, (_, index) => (
            <div
              key={index}
              className="space-y-3 rounded-xl border border-[var(--border)] p-4"
            >
              <div className="h-3 w-24 animate-pulse rounded bg-[var(--muted)]" />
              <div className="h-7 w-12 animate-pulse rounded bg-[var(--muted)]" />
            </div>
          ))}
        </div>

        <JourneyActivitySkeleton />
      </div>
    );
  }

  if (isError) {
    return (
      <div
        className={cn(
          'rounded-xl border border-[var(--border)] bg-[var(--card)] p-6',
          className,
        )}
        {...props}
      >
        <div className="flex flex-col items-center text-center">
          <div className="mb-3 flex size-11 items-center justify-center rounded-full bg-[var(--muted)]">
            <Activity
              className="size-5 text-[var(--muted-foreground)]"
              aria-hidden={true}
            />
          </div>

          <h3 className="text-sm font-semibold text-[var(--foreground)]">
            Unable to load journey activity
          </h3>

          <p className="mt-1 max-w-md text-sm text-[var(--muted-foreground)]">
            {error?.message ??
              'Something went wrong while retrieving the journey activity.'}
          </p>

          <button
            type="button"
            onClick={() => void refetch()}
            className="mt-4 inline-flex items-center gap-2 rounded-lg border border-[var(--border)] px-4 py-2 text-sm font-medium text-[var(--foreground)] transition-colors hover:bg-[var(--muted)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring)]"
          >
            <RefreshCw
              className="size-4"
              aria-hidden={true}
            />
            Try again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div
      className={cn('space-y-6', className)}
      {...props}
    >
      <section
        aria-label="Journey activity summary"
        className="grid grid-cols-2 gap-3 lg:grid-cols-4"
      >
        <ActivityMetric
          label="Bookings"
          value={summary.associatedBookingsCount}
          icon={CalendarDays}
        />

        <ActivityMetric
          label="Participants"
          value={summary.participantsCount}
          icon={Users}
        />

        <ActivityMetric
          label="Messages"
          value={summary.messagesCount}
          icon={MessageSquare}
        />

        <ActivityMetric
          label="Unread messages"
          value={summary.unreadMessagesCount}
          icon={Activity}
        />
      </section>

      <section className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-base font-semibold text-[var(--foreground)]">
              Activity timeline
            </h2>

            <p className="mt-1 text-sm text-[var(--muted-foreground)]">
              A chronological record of journey updates and interactions.
            </p>
          </div>

          <button
            type="button"
            onClick={() => void refetch()}
            disabled={isFetching}
            className="inline-flex items-center gap-2 rounded-lg border border-[var(--border)] px-3 py-2 text-sm font-medium text-[var(--foreground)] transition-colors hover:bg-[var(--muted)] disabled:cursor-not-allowed disabled:opacity-60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring)]"
            aria-label="Refresh journey activity"
          >
            <RefreshCw
              className={cn(
                'size-4',
                isFetching && 'animate-spin',
              )}
              aria-hidden={true}
            />
            Refresh
          </button>
        </div>

        <JourneyActivityTimeline activities={activities} />
      </section>
    </div>
  );
}

export default JourneyActivity;
