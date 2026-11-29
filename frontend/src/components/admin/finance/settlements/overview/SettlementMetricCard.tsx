
import type { ReactNode } from 'react';

// -----------------------------------------------------------------------------
// sisiMove Admin — Settlement Metric Card
// -----------------------------------------------------------------------------
//
// Responsibilities:
// - Present one settlement overview metric.
// - Support a primary value and optional supporting description.
//
// Architecture:
// - Presentation only.
// - Metric values are supplied by the consuming component.
// -----------------------------------------------------------------------------

export interface SettlementMetricCardProps {
  readonly label: string;
  readonly value: ReactNode;
  readonly description?: string;
  readonly className?: string;
}

export function SettlementMetricCard({
  label,
  value,
  description,
  className,
}: SettlementMetricCardProps) {
  return (
    <article
      className={[
        'min-w-0 rounded-[var(--radius-lg)]',
        'border border-[var(--border)]',
        'bg-[var(--surface)] p-4 sm:p-5',
        className,
      ].filter(Boolean).join(' ')}
    >
      <p className="text-sm font-medium text-[var(--foreground-secondary)]">
        {label}
      </p>

      <div className="mt-2 text-2xl font-semibold tabular-nums text-[var(--foreground)]">
        {value}
      </div>

      {description ? (
        <p className="mt-1 text-xs text-[var(--foreground-muted)]">
          {description}
        </p>
      ) : null}
    </article>
  );
}
