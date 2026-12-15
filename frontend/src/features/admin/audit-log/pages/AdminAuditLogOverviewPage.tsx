
'use client';

// -----------------------------------------------------------------------------
// sisiMove — Admin Audit Log Overview Page
// -----------------------------------------------------------------------------
//
// Responsibilities:
// - Load Audit Log statistics.
// - Load recent audit events.
// - Display audit activity summaries.
// - Display recent audit events.
// - Support manual data refresh.
// - Preserve previously loaded data during background refresh failures.
// - Expose navigation callbacks to the parent route.
//
// Security boundaries:
// - This page is read-only.
// - It does not create, update or delete audit records.
// - It does not expose raw StoredEvent payloads.
// - It does not expose unrestricted platform ownership metadata.
// - Backend authorization remains authoritative.
//
// Architectural boundaries:
// - Query hooks own server-state retrieval and caching.
// - API services own HTTP communication and response mapping.
// - The backend owns statistical calculations.
// - Reusable components own presentation.
// - This page coordinates queries and page-level actions.
//
// -----------------------------------------------------------------------------

import {
  useCallback,
  useMemo,
} from 'react';

import {
  RefreshCw,
} from 'lucide-react';

import {
  Button,
} from '@/components/ui';

import {
  cn,
} from '@/foundation/utils/cn';

import type {
  AdminAuditEvent,
} from '../models';

import {
  useAdminAuditEvents,
  useAdminAuditStatistics,
} from '../hooks';

import {
  AdminAuditLogOverview,
} from '../components/overview';

// =============================================================================
// Types
// =============================================================================

export interface AdminAuditLogOverviewPageProps {
  /**
   * Called when an audit event is selected.
   */
  onSelectEvent?: (event: AdminAuditEvent) => void;

  /**
   * Navigate to the complete audit-event directory.
   */
  onViewAllEvents?: () => void;

  /**
   * Additional root element classes.
   */
  className?: string;
}

// =============================================================================
// Constants
// =============================================================================

const RECENT_EVENT_LIMIT = 5;

const EMPTY_AUDIT_EVENTS: readonly AdminAuditEvent[] = [];

// =============================================================================
// Helpers
// =============================================================================

/**
 * Sort audit events by occurrence date, newest first.
 *
 * Invalid timestamps are placed after valid timestamps.
 */
function sortByNewest(
  events: readonly AdminAuditEvent[],
): AdminAuditEvent[] {
  return [...events].sort((first, second) => {
    const firstTime = new Date(first.occurredAt).getTime();
    const secondTime = new Date(second.occurredAt).getTime();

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

/**
 * Format the last successful query update timestamp.
 */
function formatLastUpdated(value: number): string | null {
  if (!Number.isFinite(value) || value <= 0) {
    return null;
  }

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return null;
  }

  return new Intl.DateTimeFormat('en-KE', {
    dateStyle: 'medium',
    timeStyle: 'short',
  }).format(date);
}

// =============================================================================
// Page
// =============================================================================

export function AdminAuditLogOverviewPage({
  onSelectEvent,
  onViewAllEvents,
  className,
}: AdminAuditLogOverviewPageProps) {
  // ===========================================================================
  // Queries
  // ===========================================================================

  const auditEventsQuery = useAdminAuditEvents();

  const auditStatisticsQuery = useAdminAuditStatistics();

  // ===========================================================================
  // Query Data
  // ===========================================================================

  const events =
    auditEventsQuery.data?.items ?? EMPTY_AUDIT_EVENTS;

  const statistics = auditStatisticsQuery.data;

  const hasEventsData = auditEventsQuery.data !== undefined;

  const hasStatisticsData = statistics !== undefined;

  // ===========================================================================
  // Query States
  // ===========================================================================

  const isInitialLoading =
    (auditEventsQuery.isLoading && !hasEventsData) ||
    (auditStatisticsQuery.isLoading && !hasStatisticsData);

  const isFetching =
    auditEventsQuery.isFetching ||
    auditStatisticsQuery.isFetching;

  const hasInitialError =
    (auditEventsQuery.isError && !hasEventsData) ||
    (auditStatisticsQuery.isError && !hasStatisticsData);

  const hasBackgroundError =
    (auditEventsQuery.isError && hasEventsData) ||
    (auditStatisticsQuery.isError && hasStatisticsData);

  // ===========================================================================
  // Last Successful Update
  // ===========================================================================

  const lastUpdatedAt = Math.max(
    auditEventsQuery.dataUpdatedAt,
    auditStatisticsQuery.dataUpdatedAt,
  );

  const lastUpdatedLabel = formatLastUpdated(lastUpdatedAt);

  // ===========================================================================
  // Recent Events
  // ===========================================================================

  const recentEvents = useMemo(() => {
    if (events.length === 0) {
      return EMPTY_AUDIT_EVENTS;
    }

    return sortByNewest(events).slice(0, RECENT_EVENT_LIMIT);
  }, [events]);


  // ===========================================================================
  // Refresh
  // ===========================================================================

  const {
    refetch: refetchAuditEvents,
  } = auditEventsQuery;

  const {
    refetch: refetchAuditStatistics,
  } = auditStatisticsQuery;

  const handleRefresh = useCallback(async (): Promise<void> => {
    await Promise.all([
      refetchAuditEvents(),
      refetchAuditStatistics(),
    ]);
  }, [
    refetchAuditEvents,
    refetchAuditStatistics,
  ]);


  // ===========================================================================
  // Initial Loading
  // ===========================================================================

  if (isInitialLoading) {
    return (
      <main
        className={cn('min-w-0', className)}
        role="status"
        aria-live="polite"
        aria-busy="true"
      >
        <div className="animate-pulse space-y-6">
          <div className="h-10 w-64 rounded-md bg-[var(--background-muted)]" />

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {Array.from({ length: 4 }, (_, index) => (
              <div
                key={index}
                className={cn(
                  'h-28 rounded-lg border',
                  'border-[var(--border)] bg-[var(--surface)]',
                )}
              />
            ))}
          </div>

          <div
            className={cn(
              'h-64 rounded-lg border',
              'border-[var(--border)] bg-[var(--surface)]',
            )}
          />
        </div>

        <span className="sr-only">
          Loading Audit Log overview...
        </span>
      </main>
    );
  }

  // ===========================================================================
  // Initial Error
  // ===========================================================================

  if (hasInitialError || !statistics) {
    return (
      <main className={cn('min-w-0', className)}>
        <section
          className={cn(
            'rounded-lg border border-[var(--danger)]',
            'bg-[var(--danger-soft)] p-6',
          )}
          role="alert"
        >
          <h2 className="text-base font-semibold text-[var(--foreground)]">
            Unable to load Audit Log overview
          </h2>

          <p className="mt-2 text-sm text-[var(--foreground-secondary)]">
            Audit Log statistics or recent events could not be retrieved.
            Check your connection and try again.
          </p>

          <Button
            type="button"
            variant="outline"
            size="sm"
            className="mt-4"
            loading={isFetching}
            disabled={isFetching}
            onClick={() => {
              void handleRefresh();
            }}
          >
            Try again
          </Button>
        </section>
      </main>
    );
  }

  // ===========================================================================
  // Render
  // ===========================================================================

  return (
    <main className={cn('min-w-0', className)}>
      {/* ------------------------------------------------------------------- */}
      {/* Overview and Refresh                                                */}
      {/* ------------------------------------------------------------------- */}

      <AdminAuditLogOverview
        statistics={statistics}
        recentEvents={recentEvents}
        isStatisticsLoading={false}
        isRecentEventsLoading={false}
        onSelectEvent={onSelectEvent}
        onViewAllEvents={onViewAllEvents}
        recentEventsActions={
          <div className="flex flex-col items-end gap-1">
            <Button
              type="button"
              variant="outline"
              size="sm"
              loading={isFetching}
              disabled={isFetching}
              leadingIcon={<RefreshCw className="h-4 w-4" />}
              onClick={() => {
                void handleRefresh();
              }}
            >
              Refresh
            </Button>

            {lastUpdatedLabel && (
              <span className="text-xs text-[var(--foreground-muted)]">
                Last updated: {lastUpdatedLabel}
              </span>
            )}
          </div>
        }
      />

      {/* ------------------------------------------------------------------- */}
      {/* Background Refresh Indicator                                       */}
      {/* ------------------------------------------------------------------- */}

      {isFetching && (
        <p
          role="status"
          aria-live="polite"
          className="mt-4 text-sm text-[var(--foreground-secondary)]"
        >
          Updating Audit Log information...
        </p>
      )}

      {/* ------------------------------------------------------------------- */}
      {/* Background Refresh Error                                            */}
      {/* ------------------------------------------------------------------- */}

      {hasBackgroundError && (
        <div
          role="alert"
          className={cn(
            'mt-6 flex flex-col gap-3 rounded-lg border',
            'border-[var(--warning)] bg-[var(--warning-soft)] p-4',
            'sm:flex-row sm:items-center sm:justify-between',
          )}
        >
          <div>
            <p className="text-sm font-medium text-[var(--foreground)]">
              Some Audit Log information could not be refreshed.
            </p>

            <p className="mt-1 text-sm text-[var(--foreground-secondary)]">
              Previously loaded information is still displayed where
              available. Try refreshing again.
            </p>
          </div>

          <Button
            type="button"
            variant="outline"
            size="sm"
            loading={isFetching}
            disabled={isFetching}
            onClick={() => {
              void handleRefresh();
            }}
          >
            Retry refresh
          </Button>
        </div>
      )}
    </main>
  );
}

// =============================================================================
// Default Export
// =============================================================================

export default AdminAuditLogOverviewPage;
