
import { Card } from '@/components/ui';
import { cn } from '@/foundation/utils/cn';

import type {
  AdminAuthenticationStatus,
} from '@/features/admin/security/authentications/models';

import {
  AuthenticationStatusBadge,
} from '../shared';

// =============================================================================
// Types
// =============================================================================

export interface AuthenticationStatusDistributionItem {
  readonly status: AdminAuthenticationStatus;
  readonly count: number;
}

export interface AuthenticationStatusDistributionProps {
  readonly items: readonly AuthenticationStatusDistributionItem[];
  readonly total?: number;
  readonly title?: string;
  readonly description?: string;
  readonly className?: string;
}

// =============================================================================
// Configuration
// =============================================================================

const STATUS_ORDER: readonly AdminAuthenticationStatus[] = [
  'ACTIVE',
  'PENDING',
  'LOCKED',
  'DISABLED',
];

const STATUS_BAR_CLASSES: Record<AdminAuthenticationStatus, string> = {
  ACTIVE: 'bg-[var(--success)]',
  PENDING: 'bg-[var(--warning)]',
  LOCKED: 'bg-[var(--danger)]',
  DISABLED: 'bg-[var(--foreground-subtle)]',
};

// =============================================================================
// Component
// =============================================================================

export function AuthenticationStatusDistribution({
  items,
  total,
  title = 'Authentication status distribution',
  description = 'Registered authentication records grouped by lifecycle status.',
  className,
}: AuthenticationStatusDistributionProps) {
  const counts = new Map(
    items.map((item) => [item.status, item.count]),
  );

  const orderedItems = STATUS_ORDER.map((status) => ({
    status,
    count: counts.get(status) ?? 0,
  }));

  const calculatedTotal = orderedItems.reduce(
    (sum, item) => sum + item.count,
    0,
  );

  const denominator = total ?? calculatedTotal;

  return (
    <Card
      padding="md"
      className={cn('min-w-0 shadow-none', className)}
    >
      <div className="mb-5 space-y-1">
        <h3 className="text-base font-semibold text-[var(--foreground)]">
          {title}
        </h3>

        <p className="text-sm leading-5 text-[var(--foreground-secondary)]">
          {description}
        </p>
      </div>

      {denominator === 0 ? (
        <p className="py-6 text-sm text-[var(--foreground-muted)]">
          No authentication status data is available.
        </p>
      ) : (
        <div className="space-y-5">
          <div
            className="flex h-3 overflow-hidden rounded-full bg-[var(--background-muted)]"
            role="img"
            aria-label="Authentication status distribution"
          >
            {orderedItems.map((item) => {
              const percentage =
                Math.max(0, item.count) / denominator * 100;

              if (percentage <= 0) {
                return null;
              }

              return (
                <div
                  key={item.status}
                  className={cn(
                    'h-full transition-[width]',
                    STATUS_BAR_CLASSES[item.status],
                  )}
                  style={{ width: `${percentage}%` }}
                  title={`${item.status}: ${item.count}`}
                />
              );
            })}
          </div>

          <ul className="space-y-3">
            {orderedItems.map((item) => {
              const percentage =
                denominator > 0
                  ? (item.count / denominator) * 100
                  : 0;

              return (
                <li
                  key={item.status}
                  className="flex flex-wrap items-center justify-between gap-2"
                >
                  <AuthenticationStatusBadge
                    status={item.status}
                  />

                  <div className="flex items-center gap-3">
                    <span className="text-sm font-semibold tabular-nums text-[var(--foreground)]">
                      {item.count.toLocaleString('en-KE')}
                    </span>

                    <span className="w-12 text-right text-xs tabular-nums text-[var(--foreground-muted)]">
                      {percentage.toFixed(1)}%
                    </span>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      )}
    </Card>
  );
}

export default AuthenticationStatusDistribution;
