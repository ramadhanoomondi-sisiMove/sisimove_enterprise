
'use client';

// -----------------------------------------------------------------------------
// sisiMove — Admin Platform Ownership Overview Page
// -----------------------------------------------------------------------------
//
// Responsibilities:
// - Load the platform ownership aggregate.
// - Load platform ownership status.
// - Display ownership statistics and protection status.
// - Display recent ownership change requests.
// - Display recent ownership audit events.
// - Support manual data refresh.
// - Preserve previously loaded data during background refresh failures.
// - Expose navigation callbacks to the parent route.
//
// Security boundaries:
// - This page is presentation and query orchestration only.
// - It does not establish platform ownership.
// - It does not authorize ownership changes.
// - It does not complete ownership transfers.
// - It does not expose privileged recovery operations.
//
// -----------------------------------------------------------------------------

import { useMemo } from 'react';

import { RefreshCw } from 'lucide-react';

import { Button } from '@/components/ui';

import type {
  AdminPlatformOwnershipChangeRequestModel,
  AdminPlatformOwnershipAuditEventModel,
} from '@/features/admin/platform-ownership/models';

import {
  useAdminPlatformOwnership,
  useAdminPlatformOwnershipStatus,
} from '@/features/admin/platform-ownership/hooks';

import {
  AdminPlatformOwnershipOverviewHeader,
  AdminPlatformOwnershipOverviewStats,
  AdminPlatformOwnershipRecentAuditEvents,
  AdminPlatformOwnershipRecentRequests,
  AdminPlatformOwnershipStatusCard,
} from '@/features/admin/platform-ownership/components/overview';

import {
  AdminPlatformOwnershipErrorState,
  AdminPlatformOwnershipLoadingState,
} from '@/features/admin/platform-ownership/components/shared';

// =============================================================================
// Types
// =============================================================================

export interface AdminPlatformOwnershipOverviewPageProps {
  /**
   * Navigate to a specific ownership change request.
   */
  onSelectChangeRequest?: (publicId: string) => void;

  /**
   * Navigate to the complete change request directory.
   */
  onViewAllChangeRequests?: () => void;

  /**
   * Navigate to the complete ownership audit event directory.
   */
  onViewAllAuditEvents?: () => void;

  /**
   * Additional root element classes.
   */
  className?: string;
}

// =============================================================================
// Constants
// =============================================================================

const RECENT_RECORD_LIMIT = 5;

const EMPTY_CHANGE_REQUESTS: AdminPlatformOwnershipChangeRequestModel[] = [];

const EMPTY_AUDIT_EVENTS: AdminPlatformOwnershipAuditEventModel[] = [];

// =============================================================================
// Helpers
// =============================================================================

/**
 * Returns the most recent records first.
 *
 * Invalid dates are placed after valid dates.
 */
function sortByNewest<T extends { createdAt: string }>(
  records: T[],
): T[] {
  return [...records].sort((first, second) => {
    const firstTime = new Date(first.createdAt).getTime();
    const secondTime = new Date(second.createdAt).getTime();

    const firstIsValid = Number.isFinite(firstTime);
    const secondIsValid = Number.isFinite(secondTime);

    if (!firstIsValid && !secondIsValid) {
      return 0;
    }

    if (!firstIsValid) {
      return 1;
    }

    if (!secondIsValid) {
      return -1;
    }

    return secondTime - firstTime;
  });
}

// =============================================================================
// Page
// =============================================================================

export function AdminPlatformOwnershipOverviewPage({
  onSelectChangeRequest,
  onViewAllChangeRequests,
  onViewAllAuditEvents,
  className,
}: AdminPlatformOwnershipOverviewPageProps) {
  // ---------------------------------------------------------------------------
  // Queries
  // ---------------------------------------------------------------------------

  const ownershipQuery = useAdminPlatformOwnership();

  const ownershipStatusQuery = useAdminPlatformOwnershipStatus();

  const ownership = ownershipQuery.data;

  const status = ownershipStatusQuery.data;

  const hasOwnershipData = ownership !== undefined;

  const hasStatusData = status !== undefined;

  // ---------------------------------------------------------------------------
  // Loading state
  // ---------------------------------------------------------------------------

  const isInitialLoading =
    ownershipQuery.isLoading && !hasOwnershipData;

  const isFetching =
    ownershipQuery.isFetching ||
    ownershipStatusQuery.isFetching;

  // ---------------------------------------------------------------------------
  // Error states
  // ---------------------------------------------------------------------------

  const hasInitialOwnershipError =
    ownershipQuery.isError && !hasOwnershipData;

  const hasBackgroundError =
    (ownershipQuery.isError && hasOwnershipData) ||
    (ownershipStatusQuery.isError && hasStatusData) ||
    (ownershipStatusQuery.isError && hasOwnershipData && !hasStatusData);

  // ---------------------------------------------------------------------------
  // Last successful update
  // ---------------------------------------------------------------------------

  const lastUpdatedAt = Math.max(
    ownershipQuery.dataUpdatedAt || 0,
    ownershipStatusQuery.dataUpdatedAt || 0,
  );

  const lastUpdatedLabel = lastUpdatedAt
    ? new Date(lastUpdatedAt).toLocaleString()
    : null;

  // ---------------------------------------------------------------------------
  // Recent records
  // ---------------------------------------------------------------------------



const recentChangeRequests = useMemo(() => {
  const requests = ownership?.changeRequests;

  if (!requests?.length) {
    return EMPTY_CHANGE_REQUESTS;
  }

  return sortByNewest(requests).slice(
    0,
    RECENT_RECORD_LIMIT,
  );
}, [ownership?.changeRequests]);

const recentAuditEvents = useMemo(() => {
  const events = ownership?.auditEvents;

  if (!events?.length) {
    return EMPTY_AUDIT_EVENTS;
  }

  return sortByNewest(events).slice(
    0,
    RECENT_RECORD_LIMIT,
  );
}, [ownership?.auditEvents]);


  // ---------------------------------------------------------------------------
  // Refresh
  // ---------------------------------------------------------------------------

  const handleRefresh = async () => {
    await Promise.all([
      ownershipQuery.refetch(),
      ownershipStatusQuery.refetch(),
    ]);
  };

  // ---------------------------------------------------------------------------
  // Request selection
  // ---------------------------------------------------------------------------

  const handleSelectChangeRequest = (
    request: AdminPlatformOwnershipChangeRequestModel,
  ) => {
    onSelectChangeRequest?.(request.publicId);
  };

  // ---------------------------------------------------------------------------
  // Initial loading
  // ---------------------------------------------------------------------------

  if (isInitialLoading) {
    return (
      <AdminPlatformOwnershipLoadingState
        label="Loading platform ownership..."
        showDetails
        className={className}
      />
    );
  }

  // ---------------------------------------------------------------------------
  // Initial ownership error
  // ---------------------------------------------------------------------------

  if (hasInitialOwnershipError) {
    return (
      <AdminPlatformOwnershipErrorState
        title="Unable to load platform ownership"
        description="We could not retrieve the platform ownership information. Please try again."
        retryAction={{
          label: 'Try again',
          onClick: handleRefresh,
        }}
        className={className}
      />
    );
  }

  // ---------------------------------------------------------------------------
  // Missing aggregate data
  // ---------------------------------------------------------------------------

  if (!ownership) {
    return (
      <AdminPlatformOwnershipErrorState
        title="Platform ownership unavailable"
        description="The ownership information is currently unavailable. Refresh the page or try again later."
        retryAction={{
          label: 'Refresh',
          onClick: handleRefresh,
        }}
        className={className}
      />
    );
  }

  // ---------------------------------------------------------------------------
  // Render
  // ---------------------------------------------------------------------------

  return (
    <div className={className}>
      {/* ------------------------------------------------------------------- */}
      {/* Header                                                              */}
      {/* ------------------------------------------------------------------- */}

      <AdminPlatformOwnershipOverviewHeader
        actions={
          <div className="flex flex-col items-end gap-1">
            <Button
              type="button"
              variant="outline"
              size="sm"
              loading={isFetching}
              disabled={isFetching}
              leadingIcon={<RefreshCw className="h-4 w-4" />}
              onClick={handleRefresh}
            >
              Refresh
            </Button>

            {lastUpdatedLabel && (
              <span className="text-xs text-[var(--muted-foreground)]">
                Last updated: {lastUpdatedLabel}
              </span>
            )}
          </div>
        }
      />

      {/* ------------------------------------------------------------------- */}
      {/* Background refresh error                                            */}
      {/* ------------------------------------------------------------------- */}

      {hasBackgroundError && (
        <div
          role="status"
          className="mb-6 flex flex-col gap-3 rounded-lg border border-[var(--warning)]/30 bg-[var(--warning-soft)] p-4 sm:flex-row sm:items-center sm:justify-between"
        >
          <div>
            <p className="text-sm font-medium text-[var(--foreground)]">
              Some ownership information could not be refreshed.
            </p>

            <p className="mt-1 text-sm text-[var(--muted-foreground)]">
              Previously loaded information is still displayed where
              available. Try refreshing again.
            </p>
          </div>

          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={handleRefresh}
            disabled={isFetching}
            loading={isFetching}
          >
            Retry refresh
          </Button>
        </div>
      )}

      {/* ------------------------------------------------------------------- */}
      {/* Status unavailable notice                                           */}
      {/* ------------------------------------------------------------------- */}

      {ownership && !hasStatusData && ownershipStatusQuery.isError && (
        <div
          role="status"
          className="mb-6 rounded-lg border border-[var(--warning)]/30 bg-[var(--warning-soft)] p-4"
        >
          <p className="text-sm font-medium text-[var(--foreground)]">
            Ownership status is unavailable.
          </p>

          <p className="mt-1 text-sm text-[var(--muted-foreground)]">
            The ownership aggregate is available, but the status summary
            could not be retrieved.
          </p>
        </div>
      )}

      {/* ------------------------------------------------------------------- */}
      {/* Ownership statistics                                                */}
      {/* ------------------------------------------------------------------- */}

      {status && (
        <section className="mb-6">
          <AdminPlatformOwnershipOverviewStats
            status={status}
          />
        </section>
      )}

      {/* ------------------------------------------------------------------- */}
      {/* Ownership status                                                    */}
      {/* ------------------------------------------------------------------- */}

      {status && (
        <section className="mb-6">
          <AdminPlatformOwnershipStatusCard
            owner={ownership.owner}
            status={status}
          />
        </section>
      )}

      {/* ------------------------------------------------------------------- */}
      {/* Recent change requests                                               */}
      {/* ------------------------------------------------------------------- */}

      <section className="mb-6">
        <AdminPlatformOwnershipRecentRequests
          requests={recentChangeRequests}
          onSelectRequest={handleSelectChangeRequest}
          onViewAll={onViewAllChangeRequests}
        />
      </section>

      {/* ------------------------------------------------------------------- */}
      {/* Recent audit events                                                  */}
      {/* ------------------------------------------------------------------- */}

      <section className="mb-6">
        <AdminPlatformOwnershipRecentAuditEvents
          events={recentAuditEvents}
          onViewAll={onViewAllAuditEvents}
        />
      </section>
    </div>
  );
}

export default AdminPlatformOwnershipOverviewPage;
