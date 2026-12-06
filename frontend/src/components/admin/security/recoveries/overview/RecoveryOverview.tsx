
'use client';

import { cn } from '@/foundation/utils/cn';

import type {
  AdminRecovery,
} from '@/features/admin/security/recoveries/models';

import {
  AdminRecoveryStatus,
} from '@/features/admin/security/recoveries/models';

import {
  useAdminRecoveries,
} from '@/features/admin/security/recoveries/hooks';

import {
  RecoveryErrorState,
  RecoveryLoadingState,
  RecoveryStatusBadge,
} from '../shared';

import { RecoverySectionHeader } from '../layout';

import {
  RecoveryMetricGrid,
  type RecoveryMetric,
} from './RecoveryMetricGrid';

import {
  RecoveryStatusDistribution,
  type RecoveryStatusDistributionItem,
} from './RecoveryStatusDistribution';

import { RecoveryUsabilitySummary } from './RecoveryUsabilitySummary';
import { RecoveryExpirySummary } from './RecoveryExpirySummary';
import { RecoveryRecentActivity } from './RecoveryRecentActivity';

// =============================================================================
// Types
// =============================================================================

export interface RecoveryOverviewProps {
  readonly className?: string;
}

// =============================================================================
// Constants
// =============================================================================

/**
 * Canonical recovery statuses.
 *
 * These correspond to the backend RecoveryStatus enum.
 */
const RECOVERY_STATUSES: readonly AdminRecoveryStatus[] = [
  AdminRecoveryStatus.PENDING,
  AdminRecoveryStatus.COMPLETED,
  AdminRecoveryStatus.CANCELLED,
  AdminRecoveryStatus.EXPIRED,
];

// =============================================================================
// Helpers
// =============================================================================

function formatCount(value: number): string {
  return new Intl.NumberFormat('en-KE').format(value);
}

/**
 * Safely converts a date value into a timestamp.
 *
 * Invalid dates return zero so they do not cause unstable sorting.
 */
function getTimestamp(value: string): number {
  const timestamp = new Date(value).getTime();

  return Number.isFinite(timestamp)
    ? timestamp
    : 0;
}

/**
 * Returns recovery records ordered by most recently updated.
 *
 * The original query data is never mutated.
 */
function getRecentRecoveries(
  recoveries: readonly AdminRecovery[],
): AdminRecovery[] {
  return [...recoveries].sort((first, second) => {
    const updatedDifference =
      getTimestamp(second.updatedAt) -
      getTimestamp(first.updatedAt);

    if (updatedDifference !== 0) {
      return updatedDifference;
    }

    return (
      getTimestamp(second.requestedAt) -
      getTimestamp(first.requestedAt)
    );
  });
}

// =============================================================================
// Metric Calculations
// =============================================================================

function getRecoveryMetrics(
  recoveries: readonly AdminRecovery[],
): RecoveryMetric[] {
  const total = recoveries.length;

  const pending = recoveries.filter(
    (recovery) =>
      recovery.status === AdminRecoveryStatus.PENDING,
  ).length;

  const usable = recoveries.filter(
    (recovery) => recovery.isUsable,
  ).length;

  const expired = recoveries.filter(
    (recovery) => recovery.isExpired,
  ).length;

  return [
    {
      id: 'total-recoveries',
      label: 'Total recoveries',
      value: formatCount(total),
      description: 'Recovery records visible to this administrator.',
    },
    {
      id: 'pending-recoveries',
      label: 'Pending',
      value: formatCount(pending),
      description: 'Records currently in pending status.',
      supportingContent: (
        <div className="flex items-center gap-2">
          <RecoveryStatusBadge
            status={AdminRecoveryStatus.PENDING}
          />
        </div>
      ),
    },
    {
      id: 'usable-recoveries',
      label: 'Usable',
      value: formatCount(usable),
      description: 'Records classified as usable by the backend.',
    },
    {
      id: 'expired-recoveries',
      label: 'Expired',
      value: formatCount(expired),
      description: 'Records classified as expired by the backend.',
      supportingContent: (
        <div className="flex items-center gap-2">
          <RecoveryStatusBadge
            status={AdminRecoveryStatus.EXPIRED}
          />
        </div>
      ),
    },
  ];
}

// =============================================================================
// Status Distribution
// =============================================================================

function getStatusDistribution(
  recoveries: readonly AdminRecovery[],
): RecoveryStatusDistributionItem[] {
  const total = recoveries.length;

  return RECOVERY_STATUSES.map((status) => {
    const count = recoveries.filter(
      (recovery) => recovery.status === status,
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
// Usability Summary
// =============================================================================

function getUsabilitySummary(
  recoveries: readonly AdminRecovery[],
) {
  let usableCount = 0;
  let notUsableCount = 0;
  let unknownCount = 0;

  for (const recovery of recoveries) {
    if (recovery.isUsable) {
      usableCount += 1;
    } else if (recovery.isNotUsable) {
      notUsableCount += 1;
    } else {
      unknownCount += 1;
    }
  }

  return {
    usableCount,
    notUsableCount,
    unknownCount,
  };
}

// =============================================================================
// Expiry Summary
// =============================================================================

function getExpirySummary(
  recoveries: readonly AdminRecovery[],
) {
  let expiredCount = 0;
  let notExpiredCount = 0;

  for (const recovery of recoveries) {
    if (recovery.isExpired) {
      expiredCount += 1;
    } else {
      notExpiredCount += 1;
    }
  }

  return {
    expiredCount,
    notExpiredCount,
  };
}

// =============================================================================
// Recovery Overview
// =============================================================================

export function RecoveryOverview({
  className,
}: RecoveryOverviewProps) {
  // ---------------------------------------------------------------------------
  // Query
  // ---------------------------------------------------------------------------

  const {
    recoveries,
    query,
    isLoading,
    isFetching,
    isError,
    error,
    refetch,
  } = useAdminRecoveries();

  // ---------------------------------------------------------------------------
  // Initial Loading
  // ---------------------------------------------------------------------------

  if (isLoading && query.data === undefined) {
    return (
      <RecoveryLoadingState
        variant="directory"
      />
    );
  }

  // ---------------------------------------------------------------------------
  // Initial Error
  // ---------------------------------------------------------------------------

  if (isError && query.data === undefined) {
    return (
      <RecoveryErrorState
        title="Unable to load recovery overview"
        description="We could not retrieve recovery records. Please try again."
        error={error}
        onRetry={() => {
          void refetch();
        }}
        isRetrying={isFetching}
      />
    );
  }

  // ---------------------------------------------------------------------------
  // Derived Overview Data
  // ---------------------------------------------------------------------------

  const metrics = getRecoveryMetrics(recoveries);

  const statusDistribution =
    getStatusDistribution(recoveries);

  const usability =
    getUsabilitySummary(recoveries);

  const expiry =
    getExpirySummary(recoveries);

  const recentRecoveries =
    getRecentRecoveries(recoveries);

  // ---------------------------------------------------------------------------
  // Render
  // ---------------------------------------------------------------------------

  return (
    <section
      aria-label="Recovery overview"
      className={cn(
        'flex min-w-0 flex-col gap-6',
        className,
      )}
      aria-busy={isFetching}
    >
      {/* ----------------------------------------------------------------- */}
      {/* Overview Heading                                                  */}
      {/* ----------------------------------------------------------------- */}

      <RecoverySectionHeader
        title="Recovery overview"
        description="A summary of recovery activity, lifecycle status and usability."
        trailingContent={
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

      <RecoveryMetricGrid
        metrics={metrics}
        columns={4}
      />

      {/* ----------------------------------------------------------------- */}
      {/* Status Distribution and Usability                                 */}
      {/* ----------------------------------------------------------------- */}

      <div className="grid min-w-0 grid-cols-1 gap-4 xl:grid-cols-2">
        <RecoveryStatusDistribution
          items={statusDistribution}
          total={recoveries.length}
        />

        <RecoveryUsabilitySummary
          usableCount={usability.usableCount}
          notUsableCount={usability.notUsableCount}
          unknownCount={usability.unknownCount}
        />
      </div>

      {/* ----------------------------------------------------------------- */}
      {/* Expiry Summary                                                    */}
      {/* ----------------------------------------------------------------- */}

      <RecoveryExpirySummary
        expiredCount={expiry.expiredCount}
        notExpiredCount={expiry.notExpiredCount}
      />

      {/* ----------------------------------------------------------------- */}
      {/* Recent Activity                                                   */}
      {/* ----------------------------------------------------------------- */}

      <RecoveryRecentActivity
        recoveries={recentRecoveries}
        maxItems={5}
      />
    </section>
  );
}
