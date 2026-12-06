
import { Badge, Card } from '@/components/ui';
import { cn } from '@/foundation/utils/cn';

// =============================================================================
// Types
// =============================================================================

export type RoleStatusDistributionStatus =
  | 'ACTIVE'
  | 'INACTIVE';

export interface RoleStatusDistributionItem {
  readonly status: RoleStatusDistributionStatus;
  readonly count: number;
  readonly percentage: number;
}

export interface RoleStatusDistributionProps {
  readonly items: readonly RoleStatusDistributionItem[];
  readonly total: number;
  readonly className?: string;
}

// =============================================================================
// Helpers
// =============================================================================

function formatCount(value: number): string {
  return new Intl.NumberFormat('en-KE').format(value);
}

// =============================================================================
// Role Status Distribution
// =============================================================================

export function RoleStatusDistribution({
  items,
  total,
  className,
}: RoleStatusDistributionProps) {
  const activeItem = items.find(
    (item) => item.status === 'ACTIVE',
  );

  const inactiveItem = items.find(
    (item) => item.status === 'INACTIVE',
  );

  const activeCount = activeItem?.count ?? 0;
  const inactiveCount = inactiveItem?.count ?? 0;

  return (
    <Card
      padding="md"
      className={cn('min-w-0 space-y-5', className)}
    >
      <div>
        <h3 className="text-sm font-semibold text-[var(--foreground)]">
          Lifecycle distribution
        </h3>

        <p className="mt-1 text-sm text-[var(--foreground-secondary)]">
          Role availability across the returned records
        </p>
      </div>

      <div
        className="flex h-2 overflow-hidden rounded-full bg-[var(--background-muted)]"
        role="img"
        aria-label={`${formatCount(activeCount)} active roles and ${formatCount(inactiveCount)} inactive roles`}
      >
        {activeCount > 0 && (
          <div
            className="bg-[var(--success)] transition-[width]"
            style={{
              width: `${activeItem?.percentage ?? 0}%`,
            }}
          />
        )}

        {inactiveCount > 0 && (
          <div
            className="bg-[var(--foreground-muted)] transition-[width]"
            style={{
              width: `${inactiveItem?.percentage ?? 0}%`,
            }}
          />
        )}
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="min-w-0 space-y-2">
          <Badge variant="success" size="sm">
            Active
          </Badge>

          <p className="text-2xl font-semibold tabular-nums text-[var(--foreground)]">
            {formatCount(activeCount)}
          </p>

          <p className="text-xs text-[var(--foreground-muted)]">
            {(activeItem?.percentage ?? 0).toFixed(1)}% of {formatCount(total)}
          </p>
        </div>

        <div className="min-w-0 space-y-2">
          <Badge variant="default" size="sm">
            Inactive
          </Badge>

          <p className="text-2xl font-semibold tabular-nums text-[var(--foreground)]">
            {formatCount(inactiveCount)}
          </p>

          <p className="text-xs text-[var(--foreground-muted)]">
            {(inactiveItem?.percentage ?? 0).toFixed(1)}% of {formatCount(total)}
          </p>
        </div>
      </div>
    </Card>
  );
}
