
import { IdentityMetricCard, type IdentityMetric } from './IdentityMetricCard';

interface IdentityMetricGridProps {
  readonly metrics: readonly IdentityMetric[];
  readonly columns?: 2 | 3 | 4;
}

const columnClasses = {
  2: 'sm:grid-cols-2',
  3: 'sm:grid-cols-2 xl:grid-cols-3',
  4: 'sm:grid-cols-2 xl:grid-cols-4',
} as const;

export function IdentityMetricGrid({
  metrics,
  columns = 4,
}: IdentityMetricGridProps) {
  return (
    <div
      className={[
        'grid',
        'min-w-0',
        'grid-cols-1',
        'gap-4',
        columnClasses[columns],
      ].join(' ')}
    >
      {metrics.map((metric) => (
        <IdentityMetricCard
          key={metric.id}
          metric={metric}
        />
      ))}
    </div>
  );
}

export default IdentityMetricGrid;

export type { IdentityMetric } from './IdentityMetricCard';
