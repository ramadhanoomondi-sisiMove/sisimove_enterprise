'use client';

import type { ReactNode } from 'react';

import {
  Card,
} from '@/components/ui';

import {
  cn,
} from '@/foundation/utils/cn';

// =============================================================================
// Props
// =============================================================================

export interface MessagingMetricCardProps {
  readonly label: string;

  readonly value: string;

  readonly description?: string;

  readonly badge?: ReactNode;

  readonly className?: string;
}

// =============================================================================
// Component
// =============================================================================

export function MessagingMetricCard({
  label,
  value,
  description,
  badge,
  className,
}: MessagingMetricCardProps) {
  return (
    <Card
      className={cn(
        'min-w-0',
        className,
      )}
    >
      <div className="flex min-w-0 flex-col gap-2">
        <div className="flex items-start justify-between gap-3">
          <p className="text-sm text-[var(--foreground-muted)]">
            {label}
          </p>

          {badge}
        </div>

        <p
          className="
            text-2xl
            font-semibold
            text-[var(--foreground)]
          "
        >
          {value}
        </p>

        {description && (
          <p
            className="
              text-xs
              leading-5
              text-[var(--foreground-secondary)]
            "
          >
            {description}
          </p>
        )}
      </div>
    </Card>
  );
}

export default MessagingMetricCard;