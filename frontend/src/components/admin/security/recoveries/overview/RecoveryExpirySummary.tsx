
import { Badge, Card } from '@/components/ui';

import { cn } from '@/foundation/utils/cn';

// =============================================================================
// Types
// =============================================================================

export interface RecoveryExpirySummaryProps {
  readonly expiredCount: number;
  readonly notExpiredCount: number;
  readonly className?: string;
}

// =============================================================================
// Helpers
// =============================================================================

function formatCount(value: number): string {
  return new Intl.NumberFormat('en-KE').format(value);
}

// =============================================================================
// Component
// =============================================================================

export function RecoveryExpirySummary({
  expiredCount,
  notExpiredCount,
  className,
}: RecoveryExpirySummaryProps) {
  const total = expiredCount + notExpiredCount;

  return (
    <Card
      variant="default"
      padding="lg"
      className={cn('min-w-0', className)}
    >
      <div className="flex items-start justify-between gap-3">
        <div>
          <h3 className="text-base font-semibold text-[var(--foreground)]">
            Expiry summary
          </h3>

          <p className="mt-1 text-sm text-[var(--foreground-muted)]">
            Expiry classification reported by the recovery service.
          </p>
        </div>

        <Badge variant="default" size="sm">
          {formatCount(total)} evaluated records
        </Badge>
      </div>

      <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
        <div className="rounded-[var(--radius-md)] bg-[var(--danger-soft)] p-4">
          <Badge variant="danger" size="sm">
            Expired
          </Badge>

          <p className="mt-3 text-2xl font-semibold tabular-nums text-[var(--danger)]">
            {formatCount(expiredCount)}
          </p>

          <p className="mt-1 text-xs text-[var(--foreground-muted)]">
            Records classified as expired.
          </p>
        </div>

        <div className="rounded-[var(--radius-md)] bg-[var(--success-soft)] p-4">
          <Badge variant="success" size="sm">
            Not expired
          </Badge>

          <p className="mt-3 text-2xl font-semibold tabular-nums text-[var(--success)]">
            {formatCount(notExpiredCount)}
          </p>

          <p className="mt-1 text-xs text-[var(--foreground-muted)]">
            Records not classified as expired.
          </p>
        </div>
      </div>
    </Card>
  );
}
