
import { Card } from '@/components/ui';
import { cn } from '@/foundation/utils/cn';

// =============================================================================
// Types
// =============================================================================

export interface RoleMetric {
  readonly id: string;
  readonly label: string;
  readonly value: string;
  readonly description: string;
}

export interface RoleMetricGridProps {
  readonly metrics: readonly RoleMetric[];
  readonly columns?: 2 | 3 | 4;
  readonly className?: string;
}

// =============================================================================
// Role Metric Grid
// =============================================================================

export function RoleMetricGrid({
  metrics,
  columns = 4,
  className,
}: RoleMetricGridProps) {
  const columnClassName = {
    2: 'sm:grid-cols-2',
    3: 'sm:grid-cols-2 xl:grid-cols-3',
    4: 'sm:grid-cols-2 xl:grid-cols-4',
  }[columns];

  return (
    <div
      className={cn(
        'grid min-w-0 grid-cols-1 gap-4',
        columnClassName,
        className,
      )}
    >
      {metrics.map((metric) => (
        <Card
          key={metric.id}
          padding="md"
          className="min-w-0 space-y-2"
        >
          <p className="text-sm font-medium text-[var(--foreground-secondary)]">
            {metric.label}
          </p>

          <p className="text-2xl font-semibold tabular-nums text-[var(--foreground)]">
            {metric.value}
          </p>

          <p className="text-xs leading-relaxed text-[var(--foreground-muted)]">
            {metric.description}
          </p>
        </Card>
      ))}
    </div>
  );
}
