import { Card } from '@/components/ui';

import type { AdminSessionActivitySummary } from '@/features/admin/security/sessions/models';

import { SessionSectionHeader } from '../layout/SessionSectionHeader';

import { cn } from '@/foundation/utils/cn';

export interface SessionActivitySummaryProps {
  readonly activity: AdminSessionActivitySummary;
  readonly className?: string;
}

interface ActivityItemProps {
  readonly label: string;
  readonly value: number;
  readonly description?: string;
  readonly emphasized?: boolean;
}

function ActivityItem({
  label,
  value,
  description,
  emphasized = false,
}: ActivityItemProps) {
  return (
    <div className="flex items-start justify-between gap-4 py-3">
      <div className="min-w-0">
        <p className="text-sm font-medium text-[var(--foreground)]">
          {label}
        </p>

        {description && (
          <p className="mt-0.5 text-xs text-[var(--foreground-muted)]">
            {description}
          </p>
        )}
      </div>

      <span
        className={cn(
          'shrink-0 text-lg font-semibold tabular-nums',
          emphasized
            ? 'text-[var(--success)]'
            : 'text-[var(--foreground)]',
        )}
      >
        {value.toLocaleString()}
      </span>
    </div>
  );
}

export function SessionActivitySummary({
  activity,
  className,
}: SessionActivitySummaryProps) {
  return (
    <Card
      padding="lg"
      className={cn('h-full', className)}
    >
      <SessionSectionHeader
        title="Session activity"
        description="Activity indicators derived from the current session records."
      />

      <div className="mt-4 divide-y divide-[var(--border-subtle)]">
        <ActivityItem
          label="Active sessions"
          value={activity.activeSessions}
          description="Sessions currently marked active"
          emphasized
        />

        <ActivityItem
          label="Recently active"
          value={activity.recentlyActiveSessions}
          description="Sessions active within the configured recent window"
        />

        <ActivityItem
          label="Inactive sessions"
          value={activity.inactiveSessions}
          description="Sessions outside the recent activity window"
        />

        <ActivityItem
          label="Total sessions"
          value={activity.totalSessions}
          description="Sessions included in this summary"
        />
      </div>
    </Card>
  );
}