
'use client';

// -----------------------------------------------------------------------------
// sisiMove — Admin Audit Events Page
// -----------------------------------------------------------------------------
//
// Responsibilities:
// - Display the audit event directory.
// - Provide free-text event search.
// - Provide structured audit event filters.
// - Display paginated audit event results.
// - Navigate to individual audit event details.
// - Handle loading, error, and empty-result states.
//
// Architectural boundaries:
// - The page owns UI filter and pagination state.
// - The query hook owns server-state fetching.
// - The API layer owns request serialization.
// - The backend owns filtering and pagination.
// - The page does not filter event records locally.
// - Canonical administrative routes are defined in ADMIN_ROUTES.
//
// -----------------------------------------------------------------------------

import {
  useCallback,
  useMemo,
  useState,
} from 'react';

import { useRouter } from 'next/navigation';

import {
  Button,
} from '@/components/ui';

import {
  cn,
} from '@/foundation/utils/cn';

import {
  ADMIN_ROUTES,
} from '@/foundation/routing/admin-routes';

import type {
  AdminAuditEvent,
} from '../models';

import {
  AdminAuditEventFilters,
  AdminAuditEventPagination,
  AdminAuditEventSearch,
  AdminAuditEventTable,
} from '../components/events';

import type {
  AdminAuditEventFilterValues,
} from '../components/events';

import {
  useAdminAuditEvents,
} from '../hooks/events/useAdminAuditEvents';

import type {
  AdminAuditEventFilter,
} from '../api';

// =============================================================================
// Constants
// =============================================================================

const DEFAULT_PAGE = 1;
const DEFAULT_PAGE_SIZE = 25;

// =============================================================================
// Component
// =============================================================================

export function AdminAuditEventsPage() {
  const router = useRouter();

  // ===========================================================================
  // Local UI State
  // ===========================================================================

  const [searchTerm, setSearchTerm] = useState('');

  const [structuredFilters, setStructuredFilters] =
    useState<AdminAuditEventFilterValues>({});

  const [page, setPage] = useState(DEFAULT_PAGE);

  const [pageSize, setPageSize] = useState(DEFAULT_PAGE_SIZE);

  // ===========================================================================
  // API Filter
  // ===========================================================================

  /**
   * Build the complete backend filter.
   *
   * Empty optional values are omitted instead of being sent as undefined.
   */
  const apiFilter = useMemo<AdminAuditEventFilter>(() => {
    const normalizedSearchTerm = searchTerm.trim();

    return {
      ...structuredFilters,

      ...(normalizedSearchTerm
        ? { searchTerm: normalizedSearchTerm }
        : {}),

      page,
      pageSize,
    };
  }, [
    structuredFilters,
    searchTerm,
    page,
    pageSize,
  ]);

  // ===========================================================================
  // Audit Events Query
  // ===========================================================================

  const {
    data,
    isLoading,
    isError,
    error,
    refetch,
    isFetching,
  } = useAdminAuditEvents(apiFilter);

  const events = data?.items ?? [];
  const total = data?.total ?? 0;

  // ===========================================================================
  // Search
  // ===========================================================================

  /**
   * AdminAuditEventSearch emits a string, not a DOM event.
   */
  const handleSearchChange = useCallback(
    (nextValue: string): void => {
      setSearchTerm(nextValue);
      setPage(DEFAULT_PAGE);
    },
    [],
  );

  // ===========================================================================
  // Structured Filters
  // ===========================================================================

  const handleFiltersChange = useCallback(
    (nextFilters: AdminAuditEventFilterValues): void => {
      setStructuredFilters(nextFilters);
      setPage(DEFAULT_PAGE);
    },
    [],
  );

  const handleFiltersReset = useCallback((): void => {
    setStructuredFilters({});
    setPage(DEFAULT_PAGE);
  }, []);

  // ===========================================================================
  // Pagination
  // ===========================================================================

  const handlePageChange = useCallback(
    (nextPage: number): void => {
      setPage(nextPage);
    },
    [],
  );

  const handlePageSizeChange = useCallback(
    (nextPageSize: number): void => {
      setPageSize(nextPageSize);
      setPage(DEFAULT_PAGE);
    },
    [],
  );

  // ===========================================================================
  // Event Navigation
  // ===========================================================================

  /**
   * Navigate to the selected audit event using its canonical route.
   */
  const handleSelectEvent = useCallback(
    (event: AdminAuditEvent): void => {
      router.push(
        ADMIN_ROUTES.AUDIT_LOG_EVENT(event.publicId),
      );
    },
    [router],
  );

  // ===========================================================================
  // Render
  // ===========================================================================

  return (
    <main
      className={cn(
        'space-y-6',
        'min-w-0',
      )}
    >
      {/* ------------------------------------------------------------------ */}
      {/* Page Header                                                        */}
      {/* ------------------------------------------------------------------ */}

      <header className="space-y-2">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-2xl font-semibold tracking-tight text-[var(--foreground)]">
              Audit events
            </h1>

            <p className="mt-1 text-sm text-[var(--foreground-secondary)]">
              Review and investigate recorded platform events.
            </p>
          </div>

          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => void refetch()}
            disabled={isFetching}
          >
            {isFetching ? 'Refreshing...' : 'Refresh'}
          </Button>
        </div>
      </header>

      {/* ------------------------------------------------------------------ */}
      {/* Search                                                             */}
      {/* ------------------------------------------------------------------ */}

      <section
        aria-label="Search audit events"
        className="space-y-3"
      >
        <AdminAuditEventSearch
          value={searchTerm}
          onChange={handleSearchChange}
          disabled={isLoading}
        />
      </section>

      {/* ------------------------------------------------------------------ */}
      {/* Structured Filters                                                 */}
      {/* ------------------------------------------------------------------ */}

      <section
        aria-label="Filter audit events"
        className={cn(
          'rounded-lg border border-[var(--border)]',
          'bg-[var(--surface)] p-4',
        )}
      >
        <div className="mb-4">
          <h2 className="text-sm font-semibold text-[var(--foreground)]">
            Advanced filters
          </h2>

          <p className="mt-1 text-sm text-[var(--foreground-secondary)]">
            Narrow results by category, source, actor, aggregate, or date.
          </p>
        </div>

        <AdminAuditEventFilters
          value={structuredFilters}
          onChange={handleFiltersChange}
          onReset={handleFiltersReset}
          disabled={isLoading}
        />
      </section>

      {/* ------------------------------------------------------------------ */}
      {/* Results                                                            */}
      {/* ------------------------------------------------------------------ */}

      <section
        aria-label="Audit event results"
        className="min-w-0 space-y-4"
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="text-lg font-semibold text-[var(--foreground)]">
              Event directory
            </h2>

            <p className="text-sm text-[var(--foreground-secondary)]">
              {total.toLocaleString('en-KE')} matching events
            </p>
          </div>

          {isFetching && !isLoading && (
            <span
              role="status"
              className="text-sm text-[var(--foreground-secondary)]"
            >
              Updating results...
            </span>
          )}
        </div>

        {/* Loading */}

        {isLoading && (
          <div
            role="status"
            aria-live="polite"
            className={cn(
              'rounded-lg border border-[var(--border)]',
              'bg-[var(--surface)] px-4 py-10 text-center',
            )}
          >
            <p className="text-sm text-[var(--foreground-secondary)]">
              Loading audit events...
            </p>
          </div>
        )}

        {/* Error */}

        {!isLoading && isError && (
          <div
            role="alert"
            className={cn(
              'rounded-lg border border-[var(--danger)]',
              'bg-[var(--danger-soft)] p-4',
            )}
          >
            <h3 className="text-sm font-semibold text-[var(--foreground)]">
              Unable to load audit events
            </h3>

            <p className="mt-1 text-sm text-[var(--foreground-secondary)]">
              The audit event directory could not be loaded. Please try again.
            </p>

            <div className="mt-3">
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => void refetch()}
                disabled={isFetching}
              >
                {isFetching ? 'Retrying...' : 'Try again'}
              </Button>
            </div>
          </div>
        )}

        {/* Results Table */}

        {!isLoading && !isError && (
          <>
            <AdminAuditEventTable
              events={events}
              onSelectEvent={handleSelectEvent}
            />

            <AdminAuditEventPagination
              page={page}
              pageSize={pageSize}
              total={total}
              onPageChange={handlePageChange}
              onPageSizeChange={handlePageSizeChange}
              disabled={isFetching}
            />
          </>
        )}
      </section>
    </main>
  );
}

// =============================================================================
// Default Export
// =============================================================================

export default AdminAuditEventsPage;
