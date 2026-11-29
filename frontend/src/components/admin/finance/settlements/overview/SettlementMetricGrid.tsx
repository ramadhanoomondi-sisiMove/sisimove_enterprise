
import {
  SettlementMetricCard,
  type SettlementMetricCardProps,
} from './SettlementMetricCard';

// -----------------------------------------------------------------------------
// sisiMove Admin — Settlement Metric Grid
// -----------------------------------------------------------------------------
//
// Responsibilities:
// - Arrange settlement metric cards in a responsive grid.
// - Keep metric calculation outside the presentation component.
//
// Architecture:
// - Receives already prepared metric values.
// - Delegates individual card presentation.
// -----------------------------------------------------------------------------

export interface SettlementMetric {
  readonly id: string;
  readonly label: string;
  readonly value: SettlementMetricCardProps['value'];
  readonly description?: string;
}

export interface SettlementMetricGridProps {
  readonly metrics: readonly SettlementMetric[];
  readonly className?: string;
}

export function SettlementMetricGrid({
  metrics,
  className,
}: SettlementMetricGridProps) {
  return (
    <div
      className={[
        'grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4',
        className,
      ].filter(Boolean).join(' ')}
    >
      {metrics.map((metric) => (
        <SettlementMetricCard
          key={metric.id}
          label={metric.label}
          value={metric.value}
          description={metric.description}
        />
      ))}
    </div>
  );
}
