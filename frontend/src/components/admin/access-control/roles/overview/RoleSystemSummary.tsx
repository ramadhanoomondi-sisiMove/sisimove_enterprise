
import { Badge, Card } from '@/components/ui';
import { cn } from '@/foundation/utils/cn';

// =============================================================================
// Types
// =============================================================================

export interface RoleSystemSummaryProps {
  readonly systemCount: number;
  readonly customCount: number;
  readonly assignableCount: number;
  readonly notAssignableCount: number;
  readonly className?: string;
}

// =============================================================================
// Helpers
// =============================================================================

function formatCount(value: number): string {
  return new Intl.NumberFormat('en-KE').format(value);
}

// =============================================================================
// Role System Summary
// =============================================================================

export function RoleSystemSummary({
  systemCount,
  customCount,
  assignableCount,
  notAssignableCount,
  className,
}: RoleSystemSummaryProps) {
  return (
    <Card
      padding="md"
      className={cn('min-w-0 space-y-5', className)}
    >
      <div>
        <h3 className="text-sm font-semibold text-[var(--foreground)]">
          Role composition and eligibility
        </h3>

        <p className="mt-1 text-sm text-[var(--foreground-secondary)]">
          System ownership and backend assignment eligibility
        </p>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="min-w-0 space-y-2">
          <Badge variant="brand" size="sm">
            System
          </Badge>

          <p className="text-2xl font-semibold tabular-nums text-[var(--foreground)]">
            {formatCount(systemCount)}
          </p>

          <p className="text-xs text-[var(--foreground-muted)]">
            System-managed roles
          </p>
        </div>

        <div className="min-w-0 space-y-2">
          <Badge variant="outline" size="sm">
            Custom
          </Badge>

          <p className="text-2xl font-semibold tabular-nums text-[var(--foreground)]">
            {formatCount(customCount)}
          </p>

          <p className="text-xs text-[var(--foreground-muted)]">
            Custom roles
          </p>
        </div>
      </div>

      <div className="border-t border-[var(--border-subtle)] pt-4">
        <p className="mb-3 text-xs font-medium text-[var(--foreground-secondary)]">
          Assignment eligibility
        </p>

        <div className="grid grid-cols-2 gap-4">
          <div className="min-w-0 space-y-2">
            <Badge variant="success" size="sm">
              Assignable
            </Badge>

            <p className="text-xl font-semibold tabular-nums text-[var(--foreground)]">
              {formatCount(assignableCount)}
            </p>
          </div>

          <div className="min-w-0 space-y-2">
            <Badge variant="default" size="sm">
              Not assignable
            </Badge>

            <p className="text-xl font-semibold tabular-nums text-[var(--foreground)]">
              {formatCount(notAssignableCount)}
            </p>
          </div>
        </div>
      </div>
    </Card>
  );
}
