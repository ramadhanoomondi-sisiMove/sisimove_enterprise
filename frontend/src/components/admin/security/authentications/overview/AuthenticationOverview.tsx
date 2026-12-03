
'use client';

// -----------------------------------------------------------------------------
// sisiMove Admin — Authentication Overview
// -----------------------------------------------------------------------------
//
// Responsibilities:
// - Fetch known Authentication records through the feature query hook.
// - Derive overview metrics from successfully retrieved records.
// - Present status, security and failure summaries.
// - Present recently created Authentication records.
//
// Architecture:
// - Uses the existing batch detail-query hook.
// - Does not invent a directory or metrics endpoint.
// - Does not treat locally available records as the entire platform population.
// - Does not perform Authentication mutations.
// - Detail navigation is supplied by the consuming page.
//
// -----------------------------------------------------------------------------

import { useMemo } from 'react';

import { cn } from '@/foundation/utils/cn';

import {
  useAdminAuthentications,
} from '@/features/admin/security/authentications';


import {
  AuthenticationMetricCard,
} from './AuthenticationMetricCard';

import {
  AuthenticationMetricGrid,
} from './AuthenticationMetricGrid';

import {
  AuthenticationStatusDistribution,
} from './AuthenticationStatusDistribution';

import {
  AuthenticationSecuritySummary,
} from './AuthenticationSecuritySummary';

import {
  AuthenticationFailureSummary,
} from './AuthenticationFailureSummary';

import {
  AuthenticationRecentActivity,
} from './AuthenticationRecentActivity';


import {
  AuthenticationLoadingState,
  AuthenticationErrorState,
} from '../shared';

import type {
  AuthenticationRecentActivityItem,
} from './AuthenticationRecentActivity';

// =============================================================================
// Types
// =============================================================================

export interface AuthenticationOverviewProps {
  /**
   * Known Authentication public IDs.
   *
   * The query hook fetches each record individually.
   * This is not a platform-wide directory query.
   */
  readonly authenticationPublicIds: readonly string[];

  /**
   * Resolve the canonical detail URL for an Authentication.
   * Route construction remains outside this presentation component.
   */
  readonly getDetailHref: (publicId: string) => string;

  readonly className?: string;
}

// =============================================================================
// Component
// =============================================================================

export function AuthenticationOverview({
  authenticationPublicIds,
  getDetailHref,
  className,
}: AuthenticationOverviewProps) {
  // ---------------------------------------------------------------------------
  // Authentication Queries
  // ---------------------------------------------------------------------------

  const {
    authentications,
    requestedCount,
    loadedCount,
    isLoading,
    isFetching,
    isError,
    errors,
    refetch,
  } = useAdminAuthentications(authenticationPublicIds);

  // ---------------------------------------------------------------------------
  // Derived Overview Metrics
  // ---------------------------------------------------------------------------

  const overview = useMemo(() => {
    const statusCounts = {
      PENDING: 0,
      ACTIVE: 0,
      LOCKED: 0,
      DISABLED: 0,
    };

    let passwordChangeRequiredCount = 0;
    let authenticationFailureCount = 0;

    for (const authentication of authentications) {
      statusCounts[authentication.status] += 1;

      if (authentication.passwordMustChange) {
        passwordChangeRequiredCount += 1;
      }

      authenticationFailureCount +=
        authentication.failedAuthenticationCount;
    }

    return {
      total: authentications.length,
      statusCounts,
      passwordChangeRequiredCount,
      authenticationFailureCount,
      lockedAuthenticationCount: statusCounts.LOCKED,
    };
  }, [authentications]);

  // ---------------------------------------------------------------------------
  // Recent Authentication Records
  // ---------------------------------------------------------------------------

  const recentActivity = useMemo<
    AuthenticationRecentActivityItem[]
  >(() => {
    return [...authentications]
      .sort(
        (first, second) =>
          new Date(second.createdAt).getTime() -
          new Date(first.createdAt).getTime(),
      )
      .slice(0, 5)
      .map((authentication) => ({
        publicId: authentication.publicId,
        identityPublicId: authentication.identityPublicId,
        status: authentication.status,
        createdAt: authentication.createdAt,
        href: getDetailHref(authentication.publicId),
        description: 'Authentication record created',
      }));
  }, [authentications, getDetailHref]);

  // ---------------------------------------------------------------------------
  // Loading State
  // ---------------------------------------------------------------------------

  if (isLoading) {
    return (
      <AuthenticationLoadingState
        label="Loading authentication overview..."
      />
    );
  }

  // ---------------------------------------------------------------------------
  // Empty Input State
  // ---------------------------------------------------------------------------

  if (requestedCount === 0) {
    return (
      <section
        className={cn('min-w-0', className)}
        aria-label="Authentication overview"
      >
        <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-6">
          <h2 className="text-base font-semibold text-[var(--foreground)]">
            No authentication records supplied
          </h2>

          <p className="mt-2 text-sm text-[var(--foreground-secondary)]">
            Supply known authentication public IDs to load the overview.
            A platform-wide authentication directory is not currently
            available through this query.
          </p>
        </div>
      </section>
    );
  }

  // ---------------------------------------------------------------------------
  // Query Error State
  // ---------------------------------------------------------------------------

  if (isError && loadedCount === 0) {
    return (
        <AuthenticationErrorState
        title="Unable to load authentications"
        description="An error occurred while loading authentication records."
        onRetry={refetch}
        retryLabel="Try again"
        />
    );
  }

  // ---------------------------------------------------------------------------
  // Render
  // ---------------------------------------------------------------------------

  return (
    <section
      className={cn('min-w-0 space-y-6', className)}
      aria-label="Authentication overview"
      aria-busy={isFetching}
    >
      {/* ----------------------------------------------------------------- */}
      {/* Query Coverage                                                    */}
      {/* ----------------------------------------------------------------- */}

      <div className="flex flex-wrap items-center justify-between gap-2">
        <p
          className="text-sm text-[var(--foreground-secondary)]"
          aria-live="polite"
        >
          Showing {loadedCount.toLocaleString('en-KE')} of{' '}
          {requestedCount.toLocaleString('en-KE')} requested
          authentication records
        </p>

        {isFetching && (
          <span className="text-xs text-[var(--foreground-muted)]">
            Refreshing...
          </span>
        )}
      </div>

      {/* ----------------------------------------------------------------- */}
      {/* Partial Query Failure                                             */}
      {/* ----------------------------------------------------------------- */}

      {isError && (
        <div
          className="rounded-lg border border-[var(--warning)] bg-[var(--warning-soft)] p-4"
          role="status"
        >
          <p className="text-sm font-medium text-[var(--foreground)]">
            Some authentication records could not be loaded.
          </p>

          <p className="mt-1 text-sm text-[var(--foreground-secondary)]">
            The overview below reflects successfully retrieved records
            only. Failed requests: {errors.length}.
          </p>
        </div>
      )}

      {/* ----------------------------------------------------------------- */}
      {/* Metric Cards                                                      */}
      {/* ----------------------------------------------------------------- */}

      <AuthenticationMetricGrid columns={4}>
        <AuthenticationMetricCard
          title="Loaded authentications"
          value={overview.total}
          description="Successfully retrieved records."
        />

        <AuthenticationMetricCard
          title="Active authentications"
          value={overview.statusCounts.ACTIVE}
          description="Records currently in ACTIVE status."
        />

        <AuthenticationMetricCard
          title="Locked authentications"
          value={overview.lockedAuthenticationCount}
          description="Records currently in LOCKED status."
        />

        <AuthenticationMetricCard
          title="Password change required"
          value={overview.passwordChangeRequiredCount}
          description="Records requiring a password change."
        />
      </AuthenticationMetricGrid>

      {/* ----------------------------------------------------------------- */}
      {/* Status Distribution                                               */}
      {/* ----------------------------------------------------------------- */}

      <AuthenticationStatusDistribution
        items={[
          {
            status: 'PENDING',
            count: overview.statusCounts.PENDING,
          },
          {
            status: 'ACTIVE',
            count: overview.statusCounts.ACTIVE,
          },
          {
            status: 'LOCKED',
            count: overview.statusCounts.LOCKED,
          },
          {
            status: 'DISABLED',
            count: overview.statusCounts.DISABLED,
          },
        ]}
        total={overview.total}
      />

      {/* ----------------------------------------------------------------- */}
      {/* Security And Failure Summaries                                    */}
      {/* ----------------------------------------------------------------- */}

      <div className="grid min-w-0 grid-cols-1 gap-4 xl:grid-cols-2">
        <AuthenticationSecuritySummary
          lockedAuthenticationCount={
            overview.lockedAuthenticationCount
          }
          passwordChangeRequiredCount={
            overview.passwordChangeRequiredCount
          }
          totalAuthentications={overview.total}
        />

        <AuthenticationFailureSummary
          authenticationFailureCount={
            overview.authenticationFailureCount
          }
          description="Sum of the current failed-authentication counters across successfully retrieved records."
        />
      </div>

      {/* ----------------------------------------------------------------- */}
      {/* Recent Records                                                    */}
      {/* ----------------------------------------------------------------- */}

      <AuthenticationRecentActivity
        items={recentActivity}
        title="Recently created authentication records"
        description="The five most recently created records among those successfully retrieved."
      />
    </section>
  );
}

export default AuthenticationOverview;
