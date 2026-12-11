
import { cn } from '@/foundation/utils/cn';

import {
  NotificationMetricCard,
} from './NotificationMetricCard';

// =============================================================================
// Types
// =============================================================================

export interface NotificationMetric {
  readonly id: string;
  readonly label: string;
  readonly value: string | number;
  readonly description?: string;
  readonly icon?: React.ReactNode;
}

export interface NotificationMetricGridProps {
  readonly metrics: NotificationMetric[];
  readonly columns?: 1 | 2 | 3 | 4;
  readonly className?: string;
}

// =============================================================================
// Styles
// =============================================================================

const columnClasses: Record<
  NonNullable<NotificationMetricGridProps['columns']>,
  string
> = {
  1: 'grid-cols-1',
  2: 'grid-cols-1 sm:grid-cols-2',
  3: 'grid-cols-1 sm:grid-cols-2 xl:grid-cols-3',
  4: 'grid-cols-1 sm:grid-cols-2 xl:grid-cols-4',
};

// =============================================================================
// Component
// =============================================================================

export function NotificationMetricGrid({
  metrics,
  columns = 4,
  className,
}: NotificationMetricGridProps) {
  return (
    <div
      className={cn(
        'grid min-w-0 gap-4',
        columnClasses[columns],
        className,
      )}
    >
      {metrics.map((metric) => (
        <NotificationMetricCard
          key={metric.id}
          label={metric.label}
          value={metric.value}
          description={metric.description}
          icon={metric.icon}
        />
      ))}
    </div>
  );
}

export default NotificationMetricGrid;
