import type {
  HTMLAttributes,
} from 'react';

import { cn } from '@/foundation/utils/cn';

export interface PermissionMetricCardProps
  extends HTMLAttributes<HTMLDivElement> {
  label: string;
  value: string;
  description?: string;
}

export function PermissionMetricCard({
  label,
  value,
  description,
  className,
  ...props
}: PermissionMetricCardProps) {
  return (
    <div
      {...props}
      className={cn(
        'min-w-0 rounded-[var(--radius-lg)]',
        'border border-[var(--border-subtle)]',
        'bg-[var(--surface)] p-4',
        'space-y-2',
        className,
      )}
    >
      <p className="text-sm font-medium text-[var(--foreground-secondary)]">
        {label}
      </p>

      <p className="text-2xl font-semibold tracking-tight text-[var(--foreground)]">
        {value}
      </p>

      {description ? (
        <p className="text-xs leading-5 text-[var(--foreground-muted)]">
          {description}
        </p>
      ) : null}
    </div>
  );
}