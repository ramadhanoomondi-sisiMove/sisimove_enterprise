
import type { ReactNode } from 'react';

import { cn } from '@/foundation/utils/cn';

export interface DisbursementMetricCardProps {
  label: string;
  value: ReactNode;
  description?: string;
  icon?: ReactNode;
  className?: string;
}

export function DisbursementMetricCard({
  label,
  value,
  description,
  icon,
  className,
}: DisbursementMetricCardProps) {
  return (
    <article
      className={cn(
        'min-w-0 rounded-[var(--radius-lg)] border border-[var(--border)]',
        'bg-[var(--background)] p-4',
        className,
      )}
    >
      <div className="flex items-start justify-between gap-3">
        <p className="text-sm font-medium text-[var(--foreground-secondary)]">
          {label}
        </p>

        {icon && (
          <span className="shrink-0 text-[var(--foreground-muted)]">
            {icon}
          </span>
        )}
      </div>

      <div className="mt-3 break-words text-2xl font-semibold tracking-tight text-[var(--foreground)]">
        {value}
      </div>

      {description && (
        <p className="mt-1 text-xs leading-5 text-[var(--foreground-muted)]">
          {description}
        </p>
      )}
    </article>
  );
}

export default DisbursementMetricCard;
