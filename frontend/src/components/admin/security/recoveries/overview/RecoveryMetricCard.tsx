
import type { ReactNode } from 'react';

import { Card } from '@/components/ui';
import { cn } from '@/foundation/utils/cn';

// =============================================================================
// Types
// =============================================================================

export interface RecoveryMetricCardProps {
  readonly label: string;
  readonly value: string | number;
  readonly description?: string;
  readonly icon?: ReactNode;
  readonly supportingContent?: ReactNode;
  readonly className?: string;
}

// =============================================================================
// Component
// =============================================================================

export function RecoveryMetricCard({
  label,
  value,
  description,
  icon,
  supportingContent,
  className,
}: RecoveryMetricCardProps) {
  return (
    <Card
      variant="default"
      padding="md"
      className={cn('min-w-0', className)}
    >
      <div className="flex items-start justify-between gap-3">
        <p className="text-sm font-medium text-[var(--foreground-muted)]">
          {label}
        </p>

        {icon && (
          <span
            aria-hidden="true"
            className={cn(
              'flex h-9 w-9 shrink-0 items-center justify-center',
              'rounded-[var(--radius-md)]',
              'bg-[var(--background-muted)]',
              'text-[var(--foreground-secondary)]',
            )}
          >
            {icon}
          </span>
        )}
      </div>

      <p className="mt-3 break-words text-2xl font-semibold tracking-tight text-[var(--foreground)] tabular-nums">
        {value}
      </p>

      {description && (
        <p className="mt-1 text-sm leading-5 text-[var(--foreground-muted)]">
          {description}
        </p>
      )}

      {supportingContent && (
        <div className="mt-3 border-t border-[var(--border-subtle)] pt-3">
          {supportingContent}
        </div>
      )}
    </Card>
  );
}
