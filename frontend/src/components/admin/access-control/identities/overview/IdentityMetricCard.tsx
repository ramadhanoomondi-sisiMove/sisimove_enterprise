
import type { ReactNode } from 'react';

import { Card } from '@/components/ui';

export interface IdentityMetric {
  readonly id: string;
  readonly label: string;
  readonly value: string;
  readonly description: string;
  readonly supportingContent?: ReactNode;
}

interface IdentityMetricCardProps {
  readonly metric: IdentityMetric;
}

export function IdentityMetricCard({
  metric,
}: IdentityMetricCardProps) {
  return (
    <Card className="h-full" padding="md">
      <div className="flex h-full flex-col">
        <p className="text-sm font-medium text-[var(--foreground-muted)]">
          {metric.label}
        </p>

        <p className="mt-3 text-2xl font-semibold tracking-tight text-[var(--foreground)]">
          {metric.value}
        </p>

        <p className="mt-2 text-xs leading-5 text-[var(--foreground-muted)]">
          {metric.description}
        </p>

        {metric.supportingContent && (
          <div className="mt-4">
            {metric.supportingContent}
          </div>
        )}
      </div>
    </Card>
  );
}

export default IdentityMetricCard;
