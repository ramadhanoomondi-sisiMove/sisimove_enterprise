import type {
  AdminDisbursementAttempt,
} from '@/features/admin/finance/disbursements/models';

export interface DisbursementAttemptTimelineProps {
  readonly attempt: AdminDisbursementAttempt;
}

interface TimelineEvent {
  readonly id: string;
  readonly label: string;
  readonly timestamp: string;
}

function formatDate(value: string): string {
  const date = new Date(value);

  return Number.isNaN(date.getTime())
    ? 'Invalid date'
    : date.toLocaleString();
}

export function DisbursementAttemptTimeline({
  attempt,
}: DisbursementAttemptTimelineProps) {
  const events: TimelineEvent[] = [
    {
      id: 'created',
      label: 'Attempt created',
      timestamp: attempt.createdAt,
    },
    ...(attempt.startedAt
      ? [{
          id: 'started',
          label: 'Execution started',
          timestamp: attempt.startedAt,
        }]
      : []),
    ...(attempt.completedAt
      ? [{
          id: 'completed',
          label: 'Execution completed',
          timestamp: attempt.completedAt,
        }]
      : []),
    ...(attempt.failedAt
      ? [{
          id: 'failed',
          label: 'Execution failed',
          timestamp: attempt.failedAt,
        }]
      : []),
    {
      id: 'updated',
      label: 'Last updated',
      timestamp: attempt.updatedAt,
    },
  ].sort(
    (first, second) =>
      new Date(first.timestamp).getTime() -
      new Date(second.timestamp).getTime(),
  );

  return (
    <section className="rounded-xl border border-[var(--border)] bg-[var(--background)] p-5">
      <h3 className="text-base font-semibold text-[var(--foreground)]">
        Attempt timeline
      </h3>

      <p className="mt-1 text-sm text-[var(--foreground-muted)]">
        Chronological record of available attempt timestamps.
      </p>

      <ol className="mt-5 space-y-5">
        {events.map((event, index) => (
          <li
            key={event.id}
            className="relative flex gap-3"
          >
            <div className="flex flex-col items-center">
              <span className="mt-1 h-2.5 w-2.5 shrink-0 rounded-full bg-[var(--brand)]" />

              {index < events.length - 1 ? (
                <span className="mt-1 w-px flex-1 bg-[var(--border)]" />
              ) : null}
            </div>

            <div className="min-w-0 pb-1">
              <p className="text-sm font-medium text-[var(--foreground)]">
                {event.label}
              </p>

              <p className="mt-1 text-xs text-[var(--foreground-muted)]">
                {formatDate(event.timestamp)}
              </p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}