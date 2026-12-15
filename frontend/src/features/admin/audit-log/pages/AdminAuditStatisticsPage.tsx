
'use client';

// -----------------------------------------------------------------------------
// sisiMove — Admin Audit Statistics Page
// -----------------------------------------------------------------------------
//
// Responsibilities:
// - Retrieve audit-log statistics.
// - Compose the reusable AdminAuditStatistics component.
// - Support navigation to the audit events directory.
// - Support manual statistics refresh.
// - Handle initial loading and error states.
// - Preserve previously retrieved statistics during background refreshes.
//
// Architectural boundaries:
// - The query hook owns server-state retrieval and caching.
// - The API layer owns HTTP communication and response mapping.
// - The backend owns statistical calculations.
// - The page does not calculate statistics from event records.
// - Presentation is delegated to reusable components.
// - The page is read-only.
//
// -----------------------------------------------------------------------------

import {
  useCallback,
} from 'react';

import {
  useRouter,
} from 'next/navigation';

import {
  Button,
} from '@/components/ui';

import {
  cn,
} from '@/foundation/utils/cn';

import {
  AdminAuditStatistics,
} from '../components/statistics/AdminAuditStatistics';

import {
  useAdminAuditStatistics,
} from '../hooks/statistics/useAdminAuditStatistics';

// =============================================================================
// Component
// =============================================================================

export function AdminAuditStatisticsPage() {
  const router = useRouter();

  // ===========================================================================
  // Statistics Query
  // ===========================================================================

  const statisticsQuery = useAdminAuditStatistics();

  const {
    data: statistics,
    isLoading,
    isError,
    isFetching,
    error,
    refetch,
  } = statisticsQuery;

  // ===========================================================================
  // Actions
  // ===========================================================================

  const handleRefresh = useCallback((): void => {
    void refetch();
  }, [refetch]);

  const handleViewEvents = useCallback((): void => {
    router.push('/admin/audit-log/events');
  }, [router]);

  // ===========================================================================
  // Header Actions
  // ===========================================================================

  const headerActions = (
    <div className="flex flex-wrap gap-2">
      <Button
        type="button"
        variant="outline"
        size="sm"
        onClick={handleViewEvents}
      >
        View events
      </Button>

      <Button
        type="button"
        variant="outline"
        size="sm"
        onClick={handleRefresh}
        disabled={isFetching}
      >
        {isFetching ? 'Refreshing...' : 'Refresh'}
      </Button>
    </div>
  );

  // ===========================================================================
  // Initial Loading State
  // ===========================================================================

  if (isLoading && !statistics) {
    return (
      <main className="min-w-0 space-y-6">
        <section
          role="status"
          aria-live="polite"
          aria-busy="true"
          className={cn(
            'rounded-lg border border-[var(--border)]',
            'bg-[var(--surface)] p-6',
          )}
        >
          <p className="text-sm text-[var(--foreground-secondary)]">
            Loading audit statistics...
          </p>
        </section>
      </main>
    );
  }

  // ===========================================================================
  // Initial Error State
  // ===========================================================================

  if (isError && !statistics) {
    return (
      <main className="min-w-0 space-y-6">
        <section
          role="alert"
          className={cn(
            'rounded-lg border border-[var(--danger)]',
            'bg-[var(--danger-soft)] p-5',
          )}
        >
          <h2 className="text-base font-semibold text-[var(--foreground)]">
            Unable to load audit statistics
          </h2>

          <p className="mt-2 text-sm text-[var(--foreground-secondary)]">
            {error instanceof Error
              ? error.message
              : 'An unexpected error occurred while retrieving audit statistics.'}
          </p>

          <div className="mt-4">
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={handleRefresh}
              disabled={isFetching}
            >
              Try again
            </Button>
          </div>
        </section>
      </main>
    );
  }

  // ===========================================================================
  // Statistics Content
  // ===========================================================================

  if (!statistics) {
    return (
      <main className="min-w-0">
        <section
          role="alert"
          className={cn(
            'rounded-lg border border-[var(--border)]',
            'bg-[var(--surface)] p-6',
          )}
        >
          <p className="text-sm text-[var(--foreground-secondary)]">
            Audit statistics are currently unavailable.
          </p>

          <div className="mt-4">
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={handleRefresh}
              disabled={isFetching}
            >
              Try again
            </Button>
          </div>
        </section>
      </main>
    );
  }

  // ===========================================================================
  // Render
  // ===========================================================================

  return (
    <main className="min-w-0 space-y-6">
      {/* ------------------------------------------------------------------- */}
      {/* Background Refresh Error                                            */}
      {/* ------------------------------------------------------------------- */}

      {isError && (
        <section
          role="alert"
          className={cn(
            'rounded-lg border border-[var(--warning)]',
            'bg-[var(--warning-soft)] p-3',
          )}
        >
          <p className="text-sm text-[var(--foreground)]">
            The latest refresh failed. Previously retrieved statistics
            are still displayed.
          </p>
        </section>
      )}

      {/* ------------------------------------------------------------------- */}
      {/* Background Refresh Indicator                                       */}
      {/* ------------------------------------------------------------------- */}

      {isFetching && !isLoading && (
        <p
          role="status"
          aria-live="polite"
          className="text-sm text-[var(--foreground-secondary)]"
        >
          Updating audit statistics...
        </p>
      )}

      {/* ------------------------------------------------------------------- */}
      {/* Statistics Composition                                             */}
      {/* ------------------------------------------------------------------- */}

      <AdminAuditStatistics
        statistics={statistics}
        isLoading={false}
        headerActions={headerActions}
      />
    </main>
  );
}

// =============================================================================
// Default Export
// =============================================================================

export default AdminAuditStatisticsPage;
