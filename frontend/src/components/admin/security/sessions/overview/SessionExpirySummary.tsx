import { Badge, Card } from '@/components/ui';
import { formatDateTime } from '@/foundation';
import { cn } from '@/foundation/utils/cn';

import type { AdminSessionExpirySummary } from '@/features/admin/security/sessions/models';

import { SessionSectionHeader } from '../layout/SessionSectionHeader';

export interface SessionExpirySummaryProps {
  readonly expiry: AdminSessionExpirySummary;
  readonly className?: string;
}

export function SessionExpirySummary({
  expiry,
  className,
}: SessionExpirySummaryProps) {
  const hasExpiringSoon = expiry.expiringSoonSessions > 0;

  return (
    <Card
      padding="lg"
      className={cn('h-full', className)}
    >
      <SessionSectionHeader
        title="Session expiry"
        description="Expiry indicators across the recorded sessions."
      />

      <div className="mt-5 grid grid-cols-2 gap-3">
        <div className="rounded-[var(--radius-md)] bg-[var(--background-muted)] p-4">
          <p className="text-xs font-medium text-[var(--foreground-muted)]">
            Expired
          </p>

          <p className="mt-2 text-2xl font-semibold tabular-nums text-[var(--warning)]">
            {expiry.expiredSessions.toLocaleString()}
          </p>
        </div>

        <div className="rounded-[var(--radius-md)] bg-[var(--background-muted)] p-4">
          <p className="text-xs font-medium text-[var(--foreground-muted)]">
            Expiring soon
          </p>

          <p className="mt-2 text-2xl font-semibold tabular-nums text-[var(--foreground)]">
            {expiry.expiringSoonSessions.toLocaleString()}
          </p>
        </div>
      </div>

      <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
        <span className="text-sm text-[var(--foreground-muted)]">
          Upcoming expiry
        </span>

        <Badge variant={hasExpiringSoon ? 'warning' : 'default'}>
          {hasExpiringSoon ? 'Attention required' : 'No immediate concern'}
        </Badge>
      </div>

      {expiry.nextExpiringAt && (
        <div className="mt-3 border-t border-[var(--border-subtle)] pt-3">
          <p className="text-xs text-[var(--foreground-muted)]">
            Next recorded expiry
          </p>

          <time
            dateTime={expiry.nextExpiringAt}
            className="mt-1 block text-sm font-medium text-[var(--foreground)]"
          >
            {formatDateTime(expiry.nextExpiringAt)}
          </time>
        </div>
      )}
    </Card>
  );
}