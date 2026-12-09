'use client';

import { cn } from '@/foundation/utils/cn';

import {
  MessagingMetricCard,
} from './MessagingMetricCard';

// =============================================================================
// Types
// =============================================================================

export interface MessagingMetric {
  readonly id: string;

  readonly label: string;

  readonly value: string;

  readonly description?: string;
}

export interface MessagingMetricGridProps {
  readonly metrics: readonly MessagingMetric[];

  readonly columns?: 2 | 3 | 4;

  readonly className?: string;
}

// =============================================================================
// Helpers
// =============================================================================

function getGridColumns(
  columns: 2 | 3 | 4,
): string {
  switch (columns) {
    case 2:
      return 'md:grid-cols-2';

    case 3:
      return 'md:grid-cols-2 xl:grid-cols-3';

    case 4:
    default:
      return 'md:grid-cols-2 xl:grid-cols-4';
  }
}

// =============================================================================
// Component
// =============================================================================

export function MessagingMetricGrid({
  metrics,
  columns = 4,
  className,
}: MessagingMetricGridProps) {
  if (metrics.length === 0) {
    return null;
  }

  return (
    <div
      className={cn(
        'grid',
        'min-w-0',
        'grid-cols-1',
        'gap-4',
        getGridColumns(columns),
        className,
      )}
    >
      {metrics.map((metric) => (
        <MessagingMetricCard
          key={metric.id}
          label={metric.label}
          value={metric.value}
          description={metric.description}
        />
      ))}
    </div>
  );
}

export default MessagingMetricGrid;