
import type { ReactNode } from 'react';

import { cn } from '@/foundation/utils/cn';

export interface DisbursementMetric {
  readonly id: string;
  readonly label: string;
  readonly value: ReactNode;
  readonly description?: string;
  readonly icon?: ReactNode;
}

export interface DisbursementMetricGridProps {
  metrics: readonly DisbursementMetric[];
  className?: string;
}

export function DisbursementMetricGrid({
  metrics,
  className,
}: DisbursementMetricGridProps) {
  return (
    <div
      className={cn(
        'grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4',
        className,
      )}
    >
      {metrics.map((metric) => (
        <article
          key={metric.id}
          className="min-w-0 rounded-[var(--radius-lg)] border border-[var(--border)] bg-[var(--background)] p-4"
        >
          <div className="flex items-start justify-between gap-3">
            <p className="text-sm font-medium text-[var(--foreground-secondary)]">
              {metric.label}
            </p>

            {metric.icon && (
              <span className="shrink-0 text-[var(--foreground-muted)]">
                {metric.icon}
              </span>
            )}
          </div>

          <div className="mt-3 break-words text-2xl font-semibold tracking-tight text-[var(--foreground)]">
            {metric.value}
          </div>

          {metric.description && (
            <p className="mt-1 text-xs leading-5 text-[var(--foreground-muted)]">
              {metric.description}
            </p>
          )}
        </article>
      ))}
    </div>
  );
}

export default DisbursementMetricGrid;
