import type { ReactNode } from 'react';

import { Card } from '@/components/ui';
import { cn } from '@/foundation/utils/cn';

export type SessionMetricTone =
  | 'default'
  | 'brand'
  | 'success'
  | 'warning'
  | 'danger';

export interface SessionMetricCardProps {
  readonly label: string;
  readonly value: string | number;
  readonly description?: string;
  readonly icon?: ReactNode;
  readonly tone?: SessionMetricTone;
  readonly className?: string;
}

const valueToneClasses: Record<SessionMetricTone, string> = {
  default: 'text-[var(--foreground)]',
  brand: 'text-[var(--brand)]',
  success: 'text-[var(--success)]',
  warning: 'text-[var(--warning)]',
  danger: 'text-[var(--danger)]',
};

export function SessionMetricCard({
  label,
  value,
  description,
  icon,
  tone = 'default',
  className,
}: SessionMetricCardProps) {
  return (
    <Card
      className={cn('h-full', className)}
      padding="md"
    >
      <div className="flex items-start justify-between gap-3">
        <p className="text-sm font-medium text-[var(--foreground-muted)]">
          {label}
        </p>

        {icon && (
          <span
            aria-hidden="true"
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-[var(--radius-md)] bg-[var(--background-muted)] text-[var(--foreground-secondary)]"
          >
            {icon}
          </span>
        )}
      </div>

      <p
        className={cn(
          'mt-3 text-2xl font-semibold tracking-tight tabular-nums',
          valueToneClasses[tone],
        )}
      >
        {value}
      </p>

      {description && (
        <p className="mt-1 text-xs leading-5 text-[var(--foreground-muted)]">
          {description}
        </p>
      )}
    </Card>
  );
}