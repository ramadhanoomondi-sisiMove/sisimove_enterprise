import type { ReactNode } from 'react';

export interface AccountingMetricCardProps {
  readonly label: string;
  readonly value: ReactNode;
  readonly description?: string;
  readonly icon?: ReactNode;
  readonly supportingContent?: ReactNode;
  readonly className?: string;
}

export function AccountingMetricCard({
  label,
  value,
  description,
  icon,
  supportingContent,
  className = '',
}: AccountingMetricCardProps) {
  return (
    <article
      className={[
        'rounded-xl border border-[var(--border)] bg-[var(--surface)] p-5',
        className,
      ].join(' ')}
    >
      <div className="flex items-start justify-between gap-3">
        <p className="text-sm font-medium text-[var(--foreground-secondary)]">
          {label}
        </p>

        {icon ? (
          <span className="text-[var(--foreground-muted)]">{icon}</span>
        ) : null}
      </div>

      <p className="mt-3 text-2xl font-semibold tabular-nums text-[var(--foreground)]">
        {value}
      </p>

      {description ? (
        <p className="mt-1 text-sm text-[var(--foreground-muted)]">
          {description}
        </p>
      ) : null}

      {supportingContent ? (
        <div className="mt-3">{supportingContent}</div>
      ) : null}
    </article>
  );
}