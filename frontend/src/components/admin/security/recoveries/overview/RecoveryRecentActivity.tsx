
import { EmptyState, Card } from '@/components/ui';

import type { AdminRecovery } from '@/features/admin/security/recoveries/models';

import { cn } from '@/foundation/utils/cn';

import {
  RecoveryDate,
  RecoveryDetailLink,
  RecoveryPublicId,
  RecoveryStatusBadge,
  RecoveryTypeBadge,
} from '../shared';

import { RecoverySectionHeader } from '../layout';

// =============================================================================
// Types
// =============================================================================

export interface RecoveryRecentActivityProps {
  /**
   * Records must already be ordered by the parent.
   *
   * The component preserves the supplied order.
   */
  readonly recoveries: readonly AdminRecovery[];
  readonly maxItems?: number;
  readonly className?: string;
  readonly emptyDescription?: string;
}

// =============================================================================
// Component
// =============================================================================

export function RecoveryRecentActivity({
  recoveries,
  maxItems = 5,
  className,
  emptyDescription = 'Recovery activity will appear here when records are available.',
}: RecoveryRecentActivityProps) {
  const safeMaxItems = Math.max(
    1,
    Math.min(20, Math.floor(maxItems)),
  );

  const visibleRecoveries = recoveries.slice(0, safeMaxItems);

  return (
    <Card
      variant="default"
      padding="lg"
      className={cn('min-w-0', className)}
    >
      <RecoverySectionHeader
        title="Recent recovery activity"
        description="Recently requested or updated recovery records."
      />

      {visibleRecoveries.length === 0 ? (
        <EmptyState
          title="No recent activity"
          description={emptyDescription}
          className="py-8"
        />
      ) : (
        <div className="mt-5 divide-y divide-[var(--border-subtle)]">
          {visibleRecoveries.map((recovery) => (
            <article
              key={recovery.publicId}
              className="flex min-w-0 flex-col gap-3 py-4 first:pt-0 last:pb-0 sm:flex-row sm:items-center sm:justify-between"
            >
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <RecoveryStatusBadge
                    status={recovery.status}
                  />

                  <RecoveryTypeBadge
                    type={recovery.type}
                  />
                </div>

                <div className="mt-2 flex min-w-0 flex-wrap items-center gap-2">
                  <span className="text-xs text-[var(--foreground-muted)]">
                    Recovery reference
                  </span>

                  <RecoveryPublicId
                    publicId={recovery.publicId}
                    truncate
                  />
                </div>

                <p className="mt-1 text-xs text-[var(--foreground-muted)]">
                  Requested{' '}
                  <RecoveryDate
                    value={recovery.requestedAt}
                    format="datetime"
                  />
                </p>
              </div>

              <div className="flex shrink-0 items-center justify-between gap-3 sm:justify-end">
                <RecoveryDetailLink
                  recoveryPublicId={recovery.publicId}
                />
              </div>
            </article>
          ))}
        </div>
      )}
    </Card>
  );
}
