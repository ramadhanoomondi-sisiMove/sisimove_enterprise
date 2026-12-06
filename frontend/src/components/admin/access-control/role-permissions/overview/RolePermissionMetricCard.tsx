
import type { ReactNode } from 'react';

import { Card } from '@/components/ui';
import { cn } from '@/foundation/utils/cn';

export interface RolePermissionMetricCardProps {
  label: string;
  value: string | number;
  description?: string;
  icon?: ReactNode;
  className?: string;
}

export function RolePermissionMetricCard({
  label,
  value,
  description,
  icon,
  className,
}: RolePermissionMetricCardProps) {
  return (
    <Card
      padding="md"
      className={cn('space-y-3', className)}
    >
      <div className="flex items-start justify-between gap-3">
        <p className="text-sm font-medium text-[var(--foreground-secondary)]">
          {label}
        </p>

        {icon ? (
          <span className="text-[var(--foreground-muted)]">
            {icon}
          </span>
        ) : null}
      </div>

      <p className="text-2xl font-semibold tracking-tight text-[var(--foreground)]">
        {value}
      </p>

      {description ? (
        <p className="text-xs leading-5 text-[var(--foreground-muted)]">
          {description}
        </p>
      ) : null}
    </Card>
  );
}
