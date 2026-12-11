
import type { ReactNode } from 'react';

import { Card } from '@/components/ui';

import { cn } from '@/foundation/utils/cn';

// =============================================================================
// Types
// =============================================================================

export interface NotificationMetricCardProps {
  readonly label: string;
  readonly value: string | number;
  readonly description?: string;
  readonly icon?: ReactNode;
  readonly className?: string;
}

// =============================================================================
// Component
// =============================================================================

export function NotificationMetricCard({
  label,
  value,
  description,
  icon,
  className,
}: NotificationMetricCardProps) {
  return (
    <Card
      padding="md"
      variant="default"
      className={cn(
        'flex min-w-0 flex-col gap-3',
        className,
      )}
    >
      <div className="flex items-start justify-between gap-3">
        <p className="text-sm font-medium text-[var(--foreground-muted)]">
          {label}
        </p>

        {icon ? (
          <span className="shrink-0 text-[var(--foreground-muted)]">
            {icon}
          </span>
        ) : null}
      </div>

      <p className="break-words text-2xl font-semibold tracking-tight text-[var(--foreground)]">
        {value}
      </p>

      {description ? (
        <p className="text-xs leading-relaxed text-[var(--foreground-muted)]">
          {description}
        </p>
      ) : null}
    </Card>
  );
}

export default NotificationMetricCard;
