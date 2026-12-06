
'use client';

import { cn } from '@/foundation/utils/cn';

import type {
  AdminIdentity,
} from '@/features/admin/access-control/identities/models';

import {
  AdminIdentityStatus,
} from '@/features/admin/access-control/identities/models';

import {
  useAdminIdentities,
} from '@/features/admin/access-control/identities/hooks';

import {
  ErrorState,
  Spinner,
} from '@/components/ui';

import {
  IdentitySectionHeader,
} from '../layout';

import {
  IdentityMetricGrid,
  type IdentityMetric,
} from './IdentityMetricGrid';

import {
  IdentityStatusDistribution,
  type IdentityStatusDistributionItem,
} from './IdentityStatusDistribution';

import { IdentityLifecycleSummary } from './IdentityLifecycleSummary';
import { IdentityRecentActivity } from './IdentityRecentActivity';

// =============================================================================
// Types
// =============================================================================

export interface IdentityOverviewProps {
  readonly className?: string;
}

// =============================================================================
// Constants
// =============================================================================

const IDENTITY_STATUSES: readonly AdminIdentityStatus[] = [
  AdminIdentityStatus.PENDING,
  AdminIdentityStatus.ACTIVE,
  AdminIdentityStatus.SUSPENDED,
  AdminIdentityStatus.CLOSED,
];

// =============================================================================
// Helpers
// =============================================================================

function formatCount(value: number): string {
  return new Intl.NumberFormat('en-KE').format(value);
}

// =============================================================================
// Metric Calculations
// =============================================================================

function getIdentityMetrics(
  identities: readonly AdminIdentity[],
  totalItems: number,
): IdentityMetric[] {
  const activeCount = identities.filter(
    (identity) =>
      identity.status === AdminIdentityStatus.ACTIVE,
  ).length;

  const pendingCount = identities.filter(
    (identity) =>
      identity.status === AdminIdentityStatus.PENDING,
  ).length;

  return [
    {
      id: 'total-identities',
      label: 'Total identities',
      value: formatCount(totalItems),
      description: 'Total records matching the current directory query.',
    },
    {
      id: 'loaded-identities',
      label: 'Loaded records',
      value: formatCount(identities.length),
      description: 'Identity records currently available on this page.',
    },
    {
      id: 'active-identities',
      label: 'Active on this page',
      value: formatCount(activeCount),
      description: 'Loaded records currently in active status.',
    },
    {
      id: 'pending-identities',
      label: 'Pending on this page',
      value: formatCount(pendingCount),
      description: 'Loaded records currently awaiting activation.',
    },
  ];
}

// =============================================================================
// Status Distribution
// =============================================================================

function getStatusDistribution(
  identities: readonly AdminIdentity[],
): IdentityStatusDistributionItem[] {
  const total = identities.length;

  return IDENTITY_STATUSES.map((status) => {
    const count = identities.filter(
      (identity) => identity.status === status,
    ).length;

    return {
      status,
      count,
      percentage:
        total > 0
          ? (count / total) * 100
          : 0,
    };
  });
}

// =============================================================================
// Lifecycle Summary
// =============================================================================

function getLifecycleSummary(
  identities: readonly AdminIdentity[],
) {
  let activatedCount = 0;
  let suspendedCount = 0;
  let closedCount = 0;

  for (const identity of identities) {
    if (identity.activatedAt) {
      activatedCount += 1;
    }

    if (identity.suspendedAt) {
      suspendedCount += 1;
    }

    if (identity.closedAt) {
      closedCount += 1;
    }
  }

  return {
    activatedCount,
    suspendedCount,
    closedCount,
  };
}

// =============================================================================
// Identity Overview
// =============================================================================

export function IdentityOverview({
  className,
}: IdentityOverviewProps) {
  // ---------------------------------------------------------------------------
  // Query
  // ---------------------------------------------------------------------------

  const {
    identities,
    totalItems,
    query,
    isLoading,
    isFetching,
    isError,
    refetch,
  } = useAdminIdentities();

  // ---------------------------------------------------------------------------
  // Initial Loading
  // ---------------------------------------------------------------------------

  if (isLoading && query.data === undefined) {
    return (
      <div
        className="flex min-h-48 items-center justify-center"
        role="status"
      >
        <Spinner size="lg" label="Loading identity overview" />
      </div>
    );
  }

  // ---------------------------------------------------------------------------
  // Initial Error
  // ---------------------------------------------------------------------------

  if (isError && query.data === undefined) {
    return (
      <ErrorState
        title="Unable to load identity overview"
        description="We could not retrieve identity records. Please try again."
        retryAction={{
          label: 'Try again',
          onClick: () => {
            void refetch();
          },
        }}
      />
    );
  }

  // ---------------------------------------------------------------------------
  // Derived Overview Data
  // ---------------------------------------------------------------------------

  const metrics = getIdentityMetrics(
    identities,
    totalItems,
  );

  const statusDistribution =
    getStatusDistribution(identities);

  const lifecycle =
    getLifecycleSummary(identities);

  // ---------------------------------------------------------------------------
  // Render
  // ---------------------------------------------------------------------------

  return (
    <section
      aria-label="Identity overview"
      aria-busy={isFetching}
      className={cn(
        'flex min-w-0 flex-col gap-6',
        className,
      )}
    >
      {/* ----------------------------------------------------------------- */}
      {/* Overview Heading                                                  */}
      {/* ----------------------------------------------------------------- */}

      <IdentitySectionHeader
        title="Identity overview"
        description="A summary of identity records, lifecycle timestamps and status distribution."
        actions={
          isFetching ? (
            <span className="text-xs text-[var(--foreground-muted)]">
              Updating...
            </span>
          ) : undefined
        }
      />

      {/* ----------------------------------------------------------------- */}
      {/* Key Metrics                                                       */}
      {/* ----------------------------------------------------------------- */}

      <IdentityMetricGrid
        metrics={metrics}
        columns={4}
      />

      {/* ----------------------------------------------------------------- */}
      {/* Status Distribution                                               */}
      {/* ----------------------------------------------------------------- */}

      <div className="grid min-w-0 grid-cols-1 gap-4 xl:grid-cols-2">
        <IdentityStatusDistribution
          items={statusDistribution}
          total={identities.length}
        />

        <IdentityLifecycleSummary
          activatedCount={lifecycle.activatedCount}
          suspendedCount={lifecycle.suspendedCount}
          closedCount={lifecycle.closedCount}
        />
      </div>

      {/* ----------------------------------------------------------------- */}
      {/* Recent Activity                                                   */}
      {/* ----------------------------------------------------------------- */}

      <IdentityRecentActivity
        identities={identities}
        maxItems={5}
      />
    </section>
  );
}

export default IdentityOverview;
