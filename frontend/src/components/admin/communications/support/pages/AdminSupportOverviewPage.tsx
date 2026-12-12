
'use client';

// -----------------------------------------------------------------------------
// sisiMove — Admin Support Overview Page
// -----------------------------------------------------------------------------
//
// Main overview page for the Admin Support feature.
//
// Responsibilities:
//
// - Fetch support cases using the Admin Support Cases query hook.
// - Display the support overview header.
// - Display support case statistics.
// - Display case status distribution.
// - Display case priority distribution.
// - Display recently opened support cases.
// - Display the last successful data-fetch timestamp.
// - Support manual data refresh.
// - Handle initial loading, background fetching, and error states.
// - Preserve previously retrieved data when a background refresh fails.
// - Delegate case selection to the parent component.
//
// Data ownership:
//
// - Support case retrieval uses useAdminSupportCases.
// - React Query manages caching and server state.
// - The API facade handles backend communication.
// - The parent route/container handles navigation.
//
// Design principles:
//
// - Client component because it consumes a React Query hook.
// - Presentation and data retrieval remain separated.
// - No local duplication of server state.
// - No direct API requests from this component.
//
// -----------------------------------------------------------------------------

// =============================================================================
// Dependencies
// =============================================================================

import type { ReactNode } from 'react';

import {
  RefreshCw,
} from 'lucide-react';

// =============================================================================
// UI
// =============================================================================

import {
  Button,
} from '@/components/ui';

// =============================================================================
// Support Models
// =============================================================================

import type {
  AdminSupportCase,
} from '@/features/admin/communications/support';

// =============================================================================
// Support Hooks
// =============================================================================

import {
  useAdminSupportCases,
} from '@/features/admin/communications/support';

// =============================================================================
// Support Utilities
// =============================================================================

import {
  formatAdminSupportDateTime,
} from '@/features/admin/communications/support/utils';

// =============================================================================
// Overview Components
// =============================================================================

import {
  AdminSupportOverviewHeader,
  AdminSupportOverviewStats,
  AdminSupportStatusBreakdown,
  AdminSupportPriorityBreakdown,
  AdminSupportRecentCases,
} from '@/components/admin/communications/support/overview';

// =============================================================================
// Shared Components
// =============================================================================

import {
  AdminSupportErrorState,
  AdminSupportLoadingState,
} from '@/components/admin/communications/support/shared';

// =============================================================================
// Types
// =============================================================================

export interface AdminSupportOverviewPageProps {
  /** Callback invoked when a recent support case is selected. */
  onSelectCase?: (supportCasePublicId: string) => void;

  /** Additional actions displayed in the overview header. */
  actions?: ReactNode;

  /** Additional CSS classes. */
  className?: string;
}

// =============================================================================
// Constants
// =============================================================================

/**
 * Stable empty collection used before the first successful query response.
 *
 * Keeping this reference outside the component prevents a new fallback
 * array from being created on every render.
 */
const EMPTY_SUPPORT_CASES: AdminSupportCase[] = [];

// =============================================================================
// Component
// =============================================================================

export function AdminSupportOverviewPage({
  onSelectCase,
  actions,
  className,
}: AdminSupportOverviewPageProps) {
  // ===========================================================================
  // Support Cases Query
  // ===========================================================================

  const supportCasesQuery = useAdminSupportCases();

  // ---------------------------------------------------------------------------
  // Query Data
  // ---------------------------------------------------------------------------

  /**
   * Use the stable fallback collection until query data becomes available.
   */
  const cases =
    supportCasesQuery.data ?? EMPTY_SUPPORT_CASES;

  /**
   * Distinguishes an unavailable response from a successfully retrieved
   * collection that happens to contain zero cases.
   */
  const hasData =
    supportCasesQuery.data !== undefined;

  const isLoading =
    supportCasesQuery.isLoading;

  const isError =
    supportCasesQuery.isError;

  const isFetching =
    supportCasesQuery.isFetching;

  const isRefetching =
    supportCasesQuery.isRefetching;

  const error =
    supportCasesQuery.error;

  const dataUpdatedAt =
    supportCasesQuery.dataUpdatedAt;

  // ===========================================================================
  // Last Successful Fetch
  // ===========================================================================

  /**
   * React Query updates dataUpdatedAt after a successful data retrieval.
   *
   * Failed background refreshes therefore do not replace the timestamp
   * associated with the previously successful response.
   */
  const lastUpdatedAt =
    dataUpdatedAt > 0
      ? new Date(dataUpdatedAt)
      : undefined;

  // ===========================================================================
  // Actions
  // ===========================================================================

  // ---------------------------------------------------------------------------
  // Refresh Support Cases
  // ---------------------------------------------------------------------------

  /**
   * Requests a fresh support case collection.
   *
   * React Query remains responsible for updating the cache and query state.
   */
  const handleRefresh = (): void => {
    void supportCasesQuery.refetch();
  };

  // ===========================================================================
  // Render
  // ===========================================================================

  return (
    <main
      className={[
        'space-y-6',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
    >
      {/* ------------------------------------------------------------------- */}
      {/* Overview Header                                                     */}
      {/* ------------------------------------------------------------------- */}

      <AdminSupportOverviewHeader
        actions={
          <div className="flex flex-wrap items-center gap-2">
            {actions}

            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={handleRefresh}
              disabled={isFetching}
              loading={isFetching}
              leadingIcon={
                !isFetching ? (
                  <RefreshCw
                    size={15}
                    aria-hidden="true"
                  />
                ) : undefined
              }
            >
              Refresh
            </Button>
          </div>
        }
      />

      {/* ------------------------------------------------------------------- */}
      {/* Last Successful Fetch Information                                   */}
      {/* ------------------------------------------------------------------- */}

      {!isLoading && lastUpdatedAt ? (
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-xs text-[var(--foreground-muted)]">
            Last updated:{' '}
            <time dateTime={lastUpdatedAt.toISOString()}>
              {formatAdminSupportDateTime(lastUpdatedAt)}
            </time>
          </p>

          {isRefetching ? (
            <p
              role="status"
              className="flex items-center gap-2 text-xs text-[var(--foreground-muted)]"
            >
              <RefreshCw
                size={13}
                className="animate-spin"
                aria-hidden="true"
              />

              Updating support data...
            </p>
          ) : null}
        </div>
      ) : null}

      {/* ------------------------------------------------------------------- */}
      {/* Initial Loading State                                               */}
      {/* ------------------------------------------------------------------- */}

      {isLoading ? (
        <AdminSupportLoadingState
          variant="skeleton"
          rows={5}
          label="Loading support overview..."
        />
      ) : null}

      {/* ------------------------------------------------------------------- */}
      {/* Initial Error State                                                 */}
      {/* ------------------------------------------------------------------- */}

      {!isLoading && isError && !hasData ? (
        <AdminSupportErrorState
          title="Unable to load support overview"
          description={
            error?.message ||
            'There was a problem retrieving support case information.'
          }
          retryAction={{
            label: 'Try again',
            onClick: handleRefresh,
          }}
        />
      ) : null}

      {/* ------------------------------------------------------------------- */}
      {/* Background Refresh Error                                            */}
      {/* ------------------------------------------------------------------- */}

      {!isLoading && isError && hasData ? (
        <div
          role="alert"
          className="rounded-lg border border-[var(--border)] bg-[var(--background-muted)] p-3"
        >
          <p className="text-sm text-[var(--foreground-secondary)]">
            The latest refresh failed. Previously retrieved support
            data is still being displayed.
          </p>

          <Button
            type="button"
            variant="ghost"
            size="sm"
            onClick={handleRefresh}
            className="mt-2"
          >
            Try refreshing again
          </Button>
        </div>
      ) : null}

      {/* ------------------------------------------------------------------- */}
      {/* Overview Content                                                    */}
      {/* ------------------------------------------------------------------- */}

      {!isLoading && hasData ? (
        <div className="space-y-6">

          {/* ---------------------------------------------------------------- */}
          {/* Support Statistics                                               */}
          {/* ---------------------------------------------------------------- */}

          <section aria-label="Support case statistics">
            <AdminSupportOverviewStats
              cases={cases}
            />
          </section>

          {/* ---------------------------------------------------------------- */}
          {/* Status and Priority Breakdowns                                   */}
          {/* ---------------------------------------------------------------- */}

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">

            <section aria-label="Support cases by status">
              <AdminSupportStatusBreakdown
                cases={cases}
              />
            </section>

            <section aria-label="Support cases by priority">
              <AdminSupportPriorityBreakdown
                cases={cases}
              />
            </section>

          </div>

          {/* ---------------------------------------------------------------- */}
          {/* Recent Support Cases                                             */}
          {/* ---------------------------------------------------------------- */}

          <section aria-label="Recent support cases">
            <AdminSupportRecentCases
              cases={cases}
              limit={5}
              onSelectCase={onSelectCase}
            />
          </section>

        </div>
      ) : null}
    </main>
  );
}

// =============================================================================
// Default Export
// =============================================================================

export default AdminSupportOverviewPage;
