import { Card } from '@/components/ui';
import { formatDateTime } from '@/foundation';
import { cn } from '@/foundation/utils/cn';

import type { AdminSession } from '@/features/admin/security/sessions/models';

import {
  SessionDetailLink,
  SessionEmptyState,
  SessionLocation,
  SessionStatusBadge,
} from '../shared';

import { SessionSectionHeader } from '../layout/SessionSectionHeader';

export interface SessionRecentActivityProps {
  readonly sessions: readonly AdminSession[];
  readonly maxItems?: number;
  readonly className?: string;
}

function getRecentSessions(
  sessions: readonly AdminSession[],
  maxItems: number,
): readonly AdminSession[] {
  return [...sessions]
    .sort(
      (left, right) =>
        new Date(right.lastActivityAt).getTime() -
        new Date(left.lastActivityAt).getTime(),
    )
    .slice(0, Math.max(0, maxItems));
}

export function SessionRecentActivity({
  sessions,
  maxItems = 5,
  className,
}: SessionRecentActivityProps) {
  const recentSessions = getRecentSessions(sessions, maxItems);

  return (
    <Card
      padding="lg"
      className={cn('h-full', className)}
    >
      <SessionSectionHeader
        title="Recent session activity"
        description="Sessions ordered by their last recorded activity."
      />

      {recentSessions.length === 0 ? (
        <SessionEmptyState
          title="No session activity"
          description="There are no session records available to display."
        />
      ) : (
        <div className="mt-5 divide-y divide-[var(--border-subtle)]">
          {recentSessions.map((session) => (
            <div
              key={session.publicId}
              className="flex flex-col gap-3 py-4 first:pt-0 last:pb-0 sm:flex-row sm:items-center sm:justify-between"
            >
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <SessionStatusBadge status={session.status} />

                  <span className="font-mono text-xs text-[var(--foreground-muted)]">
                    {session.publicId}
                  </span>
                </div>

                <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[var(--foreground-muted)]">
                  <SessionLocation
                    city={session.city}
                    countryCode={session.countryCode}
                  />

                  <span>
                    Last active{' '}
                    <time dateTime={session.lastActivityAt}>
                      {formatDateTime(session.lastActivityAt)}
                    </time>
                  </span>
                </div>
              </div>

              <div className="shrink-0">
                <SessionDetailLink publicId={session.publicId} />
              </div>
            </div>
          ))}
        </div>
      )}
    </Card>
  );
}