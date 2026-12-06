
import { Card } from '@/components/ui';

interface IdentityLifecycleSummaryProps {
  readonly activatedCount: number;
  readonly suspendedCount: number;
  readonly closedCount: number;
}

const LIFECYCLE_ITEMS = [
  {
    key: 'activatedCount',
    label: 'Ever activated',
    description: 'Records with an activation timestamp.',
    color: 'text-[var(--success)]',
  },
  {
    key: 'suspendedCount',
    label: 'Ever suspended',
    description: 'Records with a suspension timestamp.',
    color: 'text-[var(--warning)]',
  },
  {
    key: 'closedCount',
    label: 'Ever closed',
    description: 'Records with a closure timestamp.',
    color: 'text-[var(--foreground-secondary)]',
  },
] as const;

export function IdentityLifecycleSummary({
  activatedCount,
  suspendedCount,
  closedCount,
}: IdentityLifecycleSummaryProps) {
  const counts = {
    activatedCount,
    suspendedCount,
    closedCount,
  };

  return (
    <Card padding="lg">
      <div className="flex flex-col gap-5">
        <div>
          <h3 className="text-base font-semibold text-[var(--foreground)]">
            Lifecycle summary
          </h3>

          <p className="mt-1 text-sm text-[var(--foreground-muted)]">
            Historical lifecycle timestamps among loaded identity records.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          {LIFECYCLE_ITEMS.map((item) => (
            <div
              key={item.key}
              className="rounded-[var(--radius-md)] bg-[var(--background-subtle)] p-4"
            >
              <p className="text-sm font-medium text-[var(--foreground-secondary)]">
                {item.label}
              </p>

              <p className={`mt-2 text-2xl font-semibold tabular-nums ${item.color}`}>
                {counts[item.key].toLocaleString('en-KE')}
              </p>

              <p className="mt-2 text-xs leading-5 text-[var(--foreground-muted)]">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </Card>
  );
}

export default IdentityLifecycleSummary;
