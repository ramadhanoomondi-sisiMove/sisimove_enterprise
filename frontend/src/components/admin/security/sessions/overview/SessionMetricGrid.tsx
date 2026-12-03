import { cn } from '@/foundation/utils/cn';

import {
  SessionMetricCard,
  type SessionMetricCardProps,
} from './SessionMetricCard';

export interface SessionMetric {
  readonly id: string;
  readonly label: string;
  readonly value: string | number;
  readonly description?: string;
  readonly icon?: SessionMetricCardProps['icon'];
  readonly tone?: SessionMetricCardProps['tone'];
}

export interface SessionMetricGridProps {
  readonly metrics: readonly SessionMetric[];
  readonly className?: string;
}

export function SessionMetricGrid({
  metrics,
  className,
}: SessionMetricGridProps) {
  return (
    <div
      className={cn(
        'grid',
        'grid-cols-1',
        'gap-4',
        'sm:grid-cols-2',
        'xl:grid-cols-4',
        className,
      )}
    >
      {metrics.map((metric) => (
        <SessionMetricCard
          key={metric.id}
          label={metric.label}
          value={metric.value}
          description={metric.description}
          icon={metric.icon}
          tone={metric.tone}
        />
      ))}
    </div>
  );
}