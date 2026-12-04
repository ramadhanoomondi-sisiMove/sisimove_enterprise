
'use client';

// -----------------------------------------------------------------------------
// sisiMove Admin — Session Overview
// -----------------------------------------------------------------------------
//
// Responsibilities:
// - Retrieve Session records through the existing Sessions query hook.
// - Derive overview metrics from retrieved records.
// - Present status, activity and expiry summaries.
// - Present recent Session activity.
// - Expose loading and error states.
//
// Architecture:
// - Uses the existing useAdminSessions hook.
// - Does not introduce an overview API endpoint.
// - Does not assume the retrieved records represent more than the API returns.
// - Does not perform Session mutations.
// - Keeps overview calculations within the presentation layer.
//
// -----------------------------------------------------------------------------

import { useState } from 'react';

import { cn } from '@/foundation/utils/cn';

import {
  useAdminSessions,
} from '@/features/admin/security/sessions/hooks/useAdminSessions';

import {
  AdminSessionStatus,
} from '@/features/admin/security/sessions/models/admin-session.enums';

import type {
  AdminSession,
} from '@/features/admin/security/sessions/models/admin-session.model';

import type {
  AdminSessionOverview,
} from '@/features/admin/security/sessions/models/admin-session-overview.model';

import {
  ErrorState,
  Skeleton,
} from '@/components/ui';

import {
  SessionSectionHeader,
} from '../layout/SessionSectionHeader';

import {
  SessionMetricGrid,
} from './SessionMetricGrid';

import {
  SessionStatusDistribution,
} from './SessionStatusDistribution';

import {
  SessionActivitySummary,
} from './SessionActivitySummary';

import {
  SessionExpirySummary,
} from './SessionExpirySummary';

import {
  SessionRecentActivity,
} from './SessionRecentActivity';

// =============================================================================
// Constants
// =============================================================================

/**
 * Frontend presentation window for recent activity.
 */
const RECENT_ACTIVITY_WINDOW_MS =
  24 * 60 * 60 * 1000;

/**
 * Frontend presentation window for upcoming expiry.
 */
const EXPIRING_SOON_WINDOW_MS =
  24 * 60 * 60 * 1000;

// =============================================================================
// Types
// =============================================================================

export interface SessionOverviewProps {
  readonly className?: string;
}

// =============================================================================
// Helpers
// =============================================================================

function getTimestamp(value: string): number | undefined {
  const timestamp = new Date(value).getTime();

  return Number.isNaN(timestamp)
    ? undefined
    : timestamp;
}

function calculatePercentage(
  count: number,
  total: number,
): number {
  if (total === 0) {
    return 0;
  }

  return Number(((count / total) * 100).toFixed(1));
}

/**
 * Derive the dashboard overview from the retrieved Session records.
 *
 * No source records are mutated.
 */
function buildSessionOverview(
  sessions: readonly AdminSession[],
  now: number,
): AdminSessionOverview {
  const statusCounts: Record<AdminSessionStatus, number> = {
    [AdminSessionStatus.ACTIVE]: 0,
    [AdminSessionStatus.EXPIRED]: 0,
    [AdminSessionStatus.REVOKED]: 0,
  };

  const recentActivityCutoff =
    now - RECENT_ACTIVITY_WINDOW_MS;

  const expiryCutoff =
    now + EXPIRING_SOON_WINDOW_MS;

  let recentlyActiveSessions = 0;
  let expiringSoonSessions = 0;

  let nextExpiringTimestamp: number | undefined;

  for (const session of sessions) {
    statusCounts[session.status] += 1;

    const lastActivityTimestamp =
      getTimestamp(session.lastActivityAt);

    if (
      lastActivityTimestamp !== undefined &&
      lastActivityTimestamp >= recentActivityCutoff &&
      lastActivityTimestamp <= now
    ) {
      recentlyActiveSessions += 1;
    }

    if (session.status !== AdminSessionStatus.ACTIVE) {
      continue;
    }

    const expiryTimestamp =
      getTimestamp(session.expiresAt);

    if (expiryTimestamp === undefined) {
      continue;
    }

    if (
      expiryTimestamp > now &&
      expiryTimestamp <= expiryCutoff
    ) {
      expiringSoonSessions += 1;
    }

    if (
      expiryTimestamp > now &&
      (
        nextExpiringTimestamp === undefined ||
        expiryTimestamp < nextExpiringTimestamp
      )
    ) {
      nextExpiringTimestamp = expiryTimestamp;
    }
  }

  const totalSessions = sessions.length;

  const activeSessions =
    statusCounts[AdminSessionStatus.ACTIVE];

  const statusDistribution = [
    AdminSessionStatus.ACTIVE,
    AdminSessionStatus.EXPIRED,
    AdminSessionStatus.REVOKED,
  ].map((status) => ({
    status,
    count: statusCounts[status],
    percentage: calculatePercentage(
      statusCounts[status],
      totalSessions,
    ),
  }));

  return {
    totalSessions,

    activeSessions,

    expiredSessions:
      statusCounts[AdminSessionStatus.EXPIRED],

    revokedSessions:
      statusCounts[AdminSessionStatus.REVOKED],

    statusDistribution,

    activity: {
      totalSessions,
      activeSessions,
      recentlyActiveSessions,

      // Inactive means active sessions without recent activity.
      inactiveSessions:
        Math.max(0, activeSessions - recentlyActiveSessions),
    },

    expiry: {
      expiredSessions:
        statusCounts[AdminSessionStatus.EXPIRED],

      expiringSoonSessions,

      nextExpiringAt:
        nextExpiringTimestamp !== undefined
          ? new Date(nextExpiringTimestamp).toISOString()
          : undefined,
    },
  };
}

// =============================================================================
// Loading State
// =============================================================================

function SessionOverviewLoading() {
  return (
    <div
      className="space-y-6"
      aria-label="Loading session overview"
      aria-busy="true"
    >
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {Array.from({ length: 4 }).map((_, index) => (
          <Skeleton
            key={index}
            className="h-28 rounded-[var(--radius-lg)]"
          />
        ))}
      </div>

      <div className="grid grid-cols-1 gap-5 xl:grid-cols-2">
        {Array.from({ length: 4 }).map((_, index) => (
          <Skeleton
            key={index}
            className="h-64 rounded-[var(--radius-lg)]"
          />
        ))}
      </div>
    </div>
  );
}

// =============================================================================
// Component
// =============================================================================

export function SessionOverview({
  className,
}: SessionOverviewProps) {
  // ---------------------------------------------------------------------------
  // Reference Time
  // ---------------------------------------------------------------------------
  // Keep the time snapshot stable across renders.
  // All hooks must execute before any conditional return.

  const [referenceTime] = useState<number>(
    () => Date.now(),
  );

  // ---------------------------------------------------------------------------
  // Session Query
  // ---------------------------------------------------------------------------

  const {
    sessions,
    isLoading,
    isFetching,
    isError,
    error,
    refetch,
  } = useAdminSessions();

  // ---------------------------------------------------------------------------
  // Derived Overview
  // ---------------------------------------------------------------------------

  const overview = buildSessionOverview(
    sessions,
    referenceTime,
  );

  // ---------------------------------------------------------------------------
  // Loading
  // ---------------------------------------------------------------------------

  if (isLoading) {
    return (
      <section
        className={cn('space-y-6', className)}
        aria-label="Session overview"
      >
        <SessionSectionHeader
          title="Overview"
          description="A summary of session status, activity and expiry across the available records."
        />

        <SessionOverviewLoading />
      </section>
    );
  }

  // ---------------------------------------------------------------------------
  // Error
  // ---------------------------------------------------------------------------

  if (isError) {
    return (
      <section
        className={cn('space-y-6', className)}
        aria-label="Session overview"
      >
        <SessionSectionHeader
          title="Overview"
          description="A summary of session status, activity and expiry across the available records."
        />

        <ErrorState
          title="Unable to load session overview"
          description={
            error instanceof Error
              ? error.message
              : 'We could not retrieve session records. Please try again.'
          }
          retryAction={{
            label: 'Retry',
            onClick: () => {
              void refetch();
            },
          }}
        />
      </section>
    );
  }

  // ---------------------------------------------------------------------------
  // Metrics
  // ---------------------------------------------------------------------------

  const metrics = [
    {
      id: 'total',
      label: 'Total sessions',
      value: overview.totalSessions,
      description: 'All retrieved session records',
      tone: 'default' as const,
    },
    {
      id: 'active',
      label: 'Active sessions',
      value: overview.activeSessions,
      description: 'Currently active sessions',
      tone: 'success' as const,
    },
    {
      id: 'expired',
      label: 'Expired sessions',
      value: overview.expiredSessions,
      description: 'Sessions marked as expired',
      tone: 'warning' as const,
    },
    {
      id: 'revoked',
      label: 'Revoked sessions',
      value: overview.revokedSessions,
      description: 'Sessions marked as revoked',
      tone: 'danger' as const,
    },
  ];

  // ---------------------------------------------------------------------------
  // Render
  // ---------------------------------------------------------------------------

  return (
    <section
      aria-labelledby="session-overview-heading"
      className={cn('space-y-6', className)}
    >
      <SessionSectionHeader
        title="Overview"
        titleId="session-overview-heading"
        description="A summary of session status, activity and expiry across the available records."
        actions={
          isFetching ? (
            <span
              className="text-xs text-[var(--foreground-muted)]"
              role="status"
            >
              Updating...
            </span>
          ) : undefined
        }
      />

      {/* ------------------------------------------------------------------- */}
      {/* Metric Cards                                                        */}
      {/* ------------------------------------------------------------------- */}

      <SessionMetricGrid metrics={metrics} />

      {/* ------------------------------------------------------------------- */}
      {/* Status Distribution and Activity                                   */}
      {/* ------------------------------------------------------------------- */}

      <div className="grid grid-cols-1 gap-5 xl:grid-cols-2">
        <SessionStatusDistribution
          overview={overview}
        />

        <SessionActivitySummary
          activity={overview.activity}
        />
      </div>

      {/* ------------------------------------------------------------------- */}
      {/* Expiry and Recent Activity                                          */}
      {/* ------------------------------------------------------------------- */}

      <div className="grid grid-cols-1 gap-5 xl:grid-cols-2">
        <SessionExpirySummary
          expiry={overview.expiry}
        />

        <SessionRecentActivity
          sessions={sessions}
        />
      </div>
    </section>
  );
}
