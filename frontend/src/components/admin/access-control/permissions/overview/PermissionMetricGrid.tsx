import { cn } from '@/foundation/utils/cn';

import {
  PermissionMetricCard,
} from './PermissionMetricCard';

export interface PermissionMetric {
  readonly id: string;
  readonly label: string;
  readonly value: string;
  readonly description?: string;
}

export interface PermissionMetricGridProps {
  readonly metrics: readonly PermissionMetric[];
  readonly columns?: 2 | 3 | 4;
  readonly className?: string;
}

const columnClasses = {
  2: 'sm:grid-cols-2',
  3: 'sm:grid-cols-2 xl:grid-cols-3',
  4: 'sm:grid-cols-2 xl:grid-cols-4',
} as const;

export function PermissionMetricGrid({
  metrics,
  columns = 4,
  className,
}: PermissionMetricGridProps) {
  return (
    <div
      className={cn(
        'grid min-w-0 grid-cols-1 gap-4',
        columnClasses[columns],
        className,
      )}
    >
      {metrics.map((metric) => (
        <PermissionMetricCard
          key={metric.id}
          label={metric.label}
          value={metric.value}
          description={metric.description}
        />
      ))}
    </div>
  );
}