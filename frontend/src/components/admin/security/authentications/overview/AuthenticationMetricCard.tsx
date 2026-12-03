
import type { ReactNode } from 'react';

import { Card } from '@/components/ui';
import { cn } from '@/foundation/utils/cn';

// =============================================================================
// Types
// =============================================================================

export interface AuthenticationMetricCardProps {
  readonly title: string;
  readonly value: string | number;
  readonly description?: string;
  readonly supportingContent?: ReactNode;
  readonly icon?: ReactNode;
  readonly className?: string;
}

// =============================================================================
// Component
// =============================================================================

export function AuthenticationMetricCard({
  title,
  value,
  description,
  supportingContent,
  icon,
  className,
}: AuthenticationMetricCardProps) {
  return (
    <Card
      padding="md"
      className={cn('min-w-0 shadow-none', className)}
    >
      <div className="flex min-w-0 items-start justify-between gap-3">
        <div className="min-w-0 space-y-1">
          <p className="text-sm font-medium text-[var(--foreground-secondary)]">
            {title}
          </p>

          <p className="break-words text-2xl font-semibold tabular-nums tracking-tight text-[var(--foreground)]">
            {typeof value === 'number'
              ? value.toLocaleString('en-KE')
              : value}
          </p>
        </div>

        {icon && (
          <div className="shrink-0 text-[var(--foreground-muted)]">
            {icon}
          </div>
        )}
      </div>

      {description && (
        <p className="mt-3 text-xs leading-5 text-[var(--foreground-muted)]">
          {description}
        </p>
      )}

      {supportingContent && (
        <div className="mt-3">
          {supportingContent}
        </div>
      )}
    </Card>
  );
}

export default AuthenticationMetricCard;
