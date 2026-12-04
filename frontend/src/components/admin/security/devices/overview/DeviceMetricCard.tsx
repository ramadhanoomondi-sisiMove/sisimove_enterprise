import type { ReactNode } from 'react';

import { Card } from '@/components/ui';

export type DeviceMetricTone =
  | 'default'
  | 'brand'
  | 'success'
  | 'warning'
  | 'danger';

export interface DeviceMetricCardProps {
  readonly label: string;
  readonly value: number | string;
  readonly description: string;
  readonly icon?: ReactNode;
  readonly tone?: DeviceMetricTone;
}

const toneClasses: Record<DeviceMetricTone, string> = {
  default: 'text-[var(--foreground)]',
  brand: 'text-[var(--brand)]',
  success: 'text-[var(--success)]',
  warning: 'text-[var(--warning)]',
  danger: 'text-[var(--danger)]',
};

export function DeviceMetricCard({
  label,
  value,
  description,
  icon,
  tone = 'default',
}: DeviceMetricCardProps) {
  return (
    <Card
      padding="md"
      className="min-w-0"
    >
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="text-sm font-medium text-[var(--foreground-secondary)]">
            {label}
          </p>

          <p
            className={[
              'mt-3 text-3xl font-semibold tracking-tight',
              toneClasses[tone],
            ].join(' ')}
          >
            {value}
          </p>
        </div>

        {icon && (
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[var(--radius-md)] bg-[var(--background-muted)] text-[var(--foreground-secondary)]">
            {icon}
          </div>
        )}
      </div>

      <p className="mt-3 text-xs leading-5 text-[var(--foreground-muted)]">
        {description}
      </p>
    </Card>
  );
}