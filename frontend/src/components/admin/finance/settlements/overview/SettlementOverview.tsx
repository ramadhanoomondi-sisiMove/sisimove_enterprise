
import type { AdminSettlementStatus } from '@/features/admin/finance/settlements';

import { useAdminSettlements } from '@/features/admin/finance/settlements';

import {
  SettlementErrorState,
  SettlementLoadingState,
} from '../shared';

import { SettlementMetricGrid } from './SettlementMetricGrid';
import { SettlementStatusDistribution } from './SettlementStatusDistribution';
import { SettlementAmountSummary } from './SettlementAmountSummary';
import { SettlementRecentActivity } from './SettlementRecentActivity';

// -----------------------------------------------------------------------------
// sisiMove Admin — Settlement Overview
// -----------------------------------------------------------------------------
//
// Responsibilities:
// - Fetch the settlement collection through useAdminSettlements.
// - Handle initial loading and collection errors.
// - Derive collection-level settlement metrics.
// - Compose the settlement overview sections.
//
// Architecture:
// - TanStack Query and API communication remain in the feature hooks/API.
// - Uses allSettlements to avoid basing overview metrics on one page.
// - Child components remain presentation-focused.
// - No settlement mutations or lifecycle decisions.
// -----------------------------------------------------------------------------

export interface SettlementOverviewProps {
  readonly recentActivityLimit?: number;
  readonly className?: string;
}

// -----------------------------------------------------------------------------
// Settlement Statuses
// -----------------------------------------------------------------------------

const SETTLEMENT_STATUSES: readonly AdminSettlementStatus[] = [
  'PENDING',
  'PROCESSING',
  'COMPLETED',
  'FAILED',
  'CANCELLED',
];

// -----------------------------------------------------------------------------
// Status Summary
// -----------------------------------------------------------------------------

function countByStatus(
  settlements: ReturnType<typeof useAdminSettlements>['allSettlements'],
): Record<AdminSettlementStatus, number> {
  const counts: Record<AdminSettlementStatus, number> = {
    PENDING: 0,
    PROCESSING: 0,
    COMPLETED: 0,
    FAILED: 0,
    CANCELLED: 0,
  };

  for (const settlement of settlements) {
    counts[settlement.status] += 1;
  }

  return counts;
}

// -----------------------------------------------------------------------------
// Settlement Overview
// -----------------------------------------------------------------------------

export function SettlementOverview({
  recentActivityLimit = 5,
  className,
}: SettlementOverviewProps) {
  // ---------------------------------------------------------------------------
  // Settlement Collection
  // ---------------------------------------------------------------------------

  const {
    allSettlements,
    isLoading,
    isError,
  } = useAdminSettlements();

  // ---------------------------------------------------------------------------
  // Loading State
  // ---------------------------------------------------------------------------

  if (isLoading) {
    return (
      <SettlementLoadingState
        rows={4}
        className={className}
      />
    );
  }

  // ---------------------------------------------------------------------------
  // Error State
  // ---------------------------------------------------------------------------

  // Preserve previously loaded data if a background refetch fails.
  if (isError && allSettlements.length === 0) {
    return (
      <SettlementErrorState />
    );
  }

  // ---------------------------------------------------------------------------
  // Status Distribution
  // ---------------------------------------------------------------------------

  const statusCounts = countByStatus(allSettlements);

  const distribution = SETTLEMENT_STATUSES.map((status) => ({
    status,
    count: statusCounts[status],
  }));

  // ---------------------------------------------------------------------------
  // Overview Metrics
  // ---------------------------------------------------------------------------

  const metrics = [
    {
      id: 'total',
      label: 'Total settlements',
      value: allSettlements.length.toLocaleString(),
      description: 'Settlement records in this collection',
    },
    {
      id: 'pending',
      label: 'Pending',
      value: statusCounts.PENDING.toLocaleString(),
      description: 'Awaiting processing',
    },
    {
      id: 'processing',
      label: 'Processing',
      value: statusCounts.PROCESSING.toLocaleString(),
      description: 'Currently being processed',
    },
    {
      id: 'completed',
      label: 'Completed',
      value: statusCounts.COMPLETED.toLocaleString(),
      description: 'Successfully completed',
    },
  ] as const;

  // ---------------------------------------------------------------------------
  // Render
  // ---------------------------------------------------------------------------

  return (
    <section
      aria-label="Settlement overview"
      className={[
        'space-y-6',
        className,
      ].filter(Boolean).join(' ')}
    >
      <SettlementMetricGrid metrics={metrics} />

      <div className="grid grid-cols-1 gap-4 xl:grid-cols-2">
        <SettlementStatusDistribution
          distribution={distribution}
          total={allSettlements.length}
        />

        <SettlementAmountSummary
          settlements={allSettlements}
        />
      </div>

      <SettlementRecentActivity
        settlements={allSettlements}
        limit={recentActivityLimit}
      />
    </section>
  );
}
