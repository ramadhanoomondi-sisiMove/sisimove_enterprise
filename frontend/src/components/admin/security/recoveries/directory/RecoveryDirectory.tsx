
'use client';

// -----------------------------------------------------------------------------
// sisiMove — Recovery Directory
// -----------------------------------------------------------------------------
//
// Responsibilities:
// - Coordinate recovery directory components.
// - Load recovery records.
// - Delegate filtering to useAdminRecoveryFilters.
// - Manage directory pagination.
// - Display loading, error, empty, and populated states.
// - Keep filter updates centralized.
//
// IMPORTANT:
// - Recovery filtering is client-side.
// - Pagination is client-side.
// - The backend list endpoint does not currently expose pagination or filters.
// - Backend-derived recovery lifecycle fields remain authoritative.
//
// -----------------------------------------------------------------------------

import {
  useState,
} from 'react';

import {
  Button,
  ErrorState,
} from '@/components/ui';

import {
  useAdminRecoveryFilters,
  useAdminRecoveries,
} from '@/features/admin/security/recoveries/hooks';

import type {
  AdminRecoveryFilters,
} from '@/features/admin/security/recoveries/models';

import {
  RecoveryDirectoryHeader,
} from './RecoveryDirectoryHeader';

import {
  RecoveryFilterChips,
} from './RecoveryFilterChips';

import {
  RecoveryFilters,
} from './RecoveryFilters';

import {
  RecoveryPagination,
} from './RecoveryPagination';

import {
  RecoverySearch,
} from './RecoverySearch';

import {
  RecoveryTable,
} from './RecoveryTable';

import {
  RecoveryTableSkeleton,
} from './RecoveryTableSkeleton';

// -----------------------------------------------------------------------------
// Types
// -----------------------------------------------------------------------------

export interface RecoveryDirectoryProps {
  readonly className?: string;
}

// -----------------------------------------------------------------------------
// Constants
// -----------------------------------------------------------------------------

const DEFAULT_PAGE_SIZE = 10;

// -----------------------------------------------------------------------------
// Recovery Directory
// -----------------------------------------------------------------------------

export function RecoveryDirectory({
  className,
}: RecoveryDirectoryProps) {
  // ---------------------------------------------------------------------------
  // Recovery Data
  // ---------------------------------------------------------------------------

  const {
    recoveries,
    query,
  } = useAdminRecoveries();

  // ---------------------------------------------------------------------------
  // Directory Filters
  // ---------------------------------------------------------------------------

  const {
    filters,
    activeFilterCount,
    hasActiveFilters,
    updateFilters,
    resetFilters,
    applyFilters,
  } = useAdminRecoveryFilters();

  // ---------------------------------------------------------------------------
  // Directory Pagination
  // ---------------------------------------------------------------------------

  const [page, setPage] = useState(1);

  const [pageSize, setPageSize] = useState(
    DEFAULT_PAGE_SIZE,
  );

  // ---------------------------------------------------------------------------
  // Apply Filters
  // ---------------------------------------------------------------------------

  const filteredRecoveries = applyFilters(recoveries);

  const totalItems = filteredRecoveries.length;

  const totalPages = Math.max(
    1,
    Math.ceil(totalItems / pageSize),
  );

  // Keep the displayed page within the available range.
  const currentPage = Math.min(page, totalPages);

  const startIndex = (currentPage - 1) * pageSize;

  const endIndex = startIndex + pageSize;

  const paginatedRecoveries = filteredRecoveries.slice(
    startIndex,
    endIndex,
  );

  // ---------------------------------------------------------------------------
  // Filter Updates
  // ---------------------------------------------------------------------------

  function handleFilterChange(
    changes: Partial<AdminRecoveryFilters>,
  ): void {
    updateFilters(changes);

    // New filter criteria should start from the first page.
    setPage(1);
  }

  function handleSearchChange(search: string): void {
    handleFilterChange({ search });
  }

  function handleResetFilters(): void {
    resetFilters();
    setPage(1);
  }

  // ---------------------------------------------------------------------------
  // Pagination Updates
  // ---------------------------------------------------------------------------

  function handlePageChange(nextPage: number): void {
    const safePage = Math.max(
      1,
      Math.min(nextPage, totalPages),
    );

    setPage(safePage);
  }

  function handlePageSizeChange(nextPageSize: number): void {
    if (
      !Number.isInteger(nextPageSize) ||
      nextPageSize <= 0
    ) {
      return;
    }

    setPageSize(nextPageSize);
    setPage(1);
  }

  // ---------------------------------------------------------------------------
  // Error State
  // ---------------------------------------------------------------------------

  if (query.error) {
    return (
      <div className={className}>
        <ErrorState
          title="Unable to load recoveries"
          description={
            query.error instanceof Error
              ? query.error.message
              : 'An unexpected error occurred while loading the recovery directory.'
          }
          retryAction={{
            label: 'Retry',
            onClick: () => {
              void query.refetch();
            },
          }}
        />
      </div>
    );
  }

  // ---------------------------------------------------------------------------
  // Directory
  // ---------------------------------------------------------------------------

  return (
    <section
      className={className}
      aria-label="Recovery directory"
      aria-busy={query.isFetching}
    >
      <div className="space-y-6">

        {/* ----------------------------------------------------------------- */}
        {/* Directory Header                                                  */}
        {/* ----------------------------------------------------------------- */}

        <RecoveryDirectoryHeader
          totalRecoveries={recoveries.length}
          filteredRecoveries={totalItems}
          activeFilterCount={activeFilterCount}
        />

        {/* ----------------------------------------------------------------- */}
        {/* Search and Filters                                                 */}
        {/* ----------------------------------------------------------------- */}

        <div className="space-y-4">

          <RecoverySearch
            value={filters.search}
            onChange={handleSearchChange}
            disabled={query.isLoading}
          />

          <RecoveryFilters
            filters={filters}
            onChange={handleFilterChange}
            disabled={query.isLoading}
          />

          {/* Active Filter Summary */}

          {hasActiveFilters && (
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">

              <RecoveryFilterChips
                filters={filters}
                onChange={handleFilterChange}
                onClearAll={handleResetFilters}
              />

              <Button
                type="button"
                variant="ghost"
                size="sm"
                onClick={handleResetFilters}
              >
                Reset filters
              </Button>

            </div>
          )}

        </div>

        {/* ----------------------------------------------------------------- */}
        {/* Loading State                                                      */}
        {/* ----------------------------------------------------------------- */}

        {query.isLoading ? (
          <RecoveryTableSkeleton />

        ) : recoveries.length === 0 ? (

          /* No Recovery Records */

          <div
            className="rounded-[var(--radius-lg)] border border-dashed border-[var(--border)] px-5 py-8 text-center"
            role="status"
          >
            <p className="text-sm font-medium text-[var(--foreground)]">
              No recovery records
            </p>

            <p className="mt-1 text-sm text-[var(--foreground-muted)]">
              There are currently no recovery requests to display.
            </p>
          </div>

        ) : totalItems === 0 ? (

          /* No Matching Records */

          <div
            className="rounded-[var(--radius-lg)] border border-dashed border-[var(--border)] px-5 py-8 text-center"
            role="status"
          >
            <p className="text-sm font-medium text-[var(--foreground)]">
              No matching recoveries
            </p>

            <p className="mt-1 text-sm text-[var(--foreground-muted)]">
              No recovery records match the selected search and filters.
            </p>

            <Button
              type="button"
              variant="outline"
              size="sm"
              className="mt-4"
              onClick={handleResetFilters}
            >
              Clear filters
            </Button>
          </div>

        ) : (

          /* Recovery Records */

          <>
            <RecoveryTable
              recoveries={paginatedRecoveries}
            />

            <RecoveryPagination
              page={currentPage}
              pageSize={pageSize}
              totalItems={totalItems}
              totalPages={totalPages}
              hasPreviousPage={currentPage > 1}
              hasNextPage={currentPage < totalPages}
              onPageChange={handlePageChange}
              onPageSizeChange={handlePageSizeChange}
            />
          </>

        )}

        {/* ----------------------------------------------------------------- */}
        {/* Background Refresh Indicator                                      */}
        {/* ----------------------------------------------------------------- */}

        {query.isFetching && !query.isLoading && (
          <p
            className="text-xs text-[var(--foreground-muted)]"
            role="status"
          >
            Refreshing recovery information…
          </p>
        )}

      </div>
    </section>
  );
}
