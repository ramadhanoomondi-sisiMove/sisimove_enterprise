
import type { ReactNode } from 'react';

import { cn } from '@/foundation/utils/cn';

import {
  RecoveryMetricCard,
  type RecoveryMetricCardProps,
} from './RecoveryMetricCard';

// =============================================================================
// Types
// =============================================================================

export type RecoveryMetric = Pick<
  RecoveryMetricCardProps,
  'label' | 'value' | 'description' | 'icon' | 'supportingContent'
> & {
  readonly id: string;
};

export interface RecoveryMetricGridProps {
  readonly metrics: readonly RecoveryMetric[];
  readonly columns?: 2 | 3 | 4;
  readonly className?: string;
  readonly emptyContent?: ReactNode;
}

// =============================================================================
// Styles
// =============================================================================

const columnClasses = {
  2: 'sm:grid-cols-2',
  3: 'sm:grid-cols-2 xl:grid-cols-3',
  4: 'sm:grid-cols-2 xl:grid-cols-4',
} satisfies Record<NonNullable<RecoveryMetricGridProps['columns']>, string>;

// =============================================================================
// Component
// =============================================================================

export function RecoveryMetricGrid({
  metrics,
  columns = 4,
  className,
  emptyContent,
}: RecoveryMetricGridProps) {
  if (metrics.length === 0) {
    return emptyContent ? (
      <>{emptyContent}</>
    ) : null;
  }

  return (
    <div
      className={cn(
        'grid min-w-0 grid-cols-1 gap-3',
        columnClasses[columns],
        className,
      )}
    >
      {metrics.map((metric) => (
        <RecoveryMetricCard
          key={metric.id}
          label={metric.label}
          value={metric.value}
          description={metric.description}
          icon={metric.icon}
          supportingContent={metric.supportingContent}
        />
      ))}
    </div>
  );
}
