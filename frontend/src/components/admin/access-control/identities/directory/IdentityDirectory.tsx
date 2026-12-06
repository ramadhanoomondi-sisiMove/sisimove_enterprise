
'use client';

// -----------------------------------------------------------------------------
// sisiMove — Identity Directory
// -----------------------------------------------------------------------------
//
// Responsibilities:
// - Coordinate Identity directory components.
// - Load identities through useAdminIdentities.
// - Manage filters through useAdminIdentityFilters.
// - Manage server-side pagination.
// - Display loading, error, empty, and populated states.
// - Refresh the directory through TanStack Query.
//
// IMPORTANT:
// - Filtering and pagination are server-side.
// - The backend response remains authoritative.
// - No client-side filtering or slicing is performed.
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
  useAdminIdentityFilters,
  useAdminIdentities,
} from '@/features/admin/access-control/identities/hooks';

import type {
  AdminIdentityQuery,
} from '@/features/admin/access-control/identities/models';

import {
  IdentityDirectoryHeader,
} from './IdentityDirectoryHeader';

import {
  IdentitySearch,
} from './IdentitySearch';

import {
  IdentityFilters,
} from './IdentityFilters';

import {
  IdentityFilterChips,
} from './IdentityFilterChips';

import {
  IdentityTable,
} from './IdentityTable';

import {
  IdentityTableSkeleton,
} from './IdentityTableSkeleton';

import {
  IdentityPagination,
} from './IdentityPagination';

// -----------------------------------------------------------------------------
// Types
// -----------------------------------------------------------------------------

export interface IdentityDirectoryProps {
  readonly className?: string;
}

// -----------------------------------------------------------------------------
// Constants
// -----------------------------------------------------------------------------

const DEFAULT_PAGE = 1;
const DEFAULT_PAGE_SIZE = 20;

// -----------------------------------------------------------------------------
// Identity Directory
// -----------------------------------------------------------------------------

export function IdentityDirectory({
  className,
}: IdentityDirectoryProps) {
  // ---------------------------------------------------------------------------
  // Filter State
  // ---------------------------------------------------------------------------

  const {
    filters,
    setFilters,
    setSearch,
    clearFilters,
    hasActiveFilters,
  } = useAdminIdentityFilters();

  // ---------------------------------------------------------------------------
  // Pagination State
  // ---------------------------------------------------------------------------

  const [page, setPage] = useState(DEFAULT_PAGE);

  const [pageSize] = useState(DEFAULT_PAGE_SIZE);

  // ---------------------------------------------------------------------------
  // Directory Query
  // ---------------------------------------------------------------------------

  const directoryQuery: AdminIdentityQuery = {
    ...filters,
    page,
    pageSize,
  };

  const {
    identities,
    data,
    query,
    isLoading,
    isFetching,
    refetch,
  } = useAdminIdentities(directoryQuery);

  // ---------------------------------------------------------------------------
  // Filter Updates
  // ---------------------------------------------------------------------------

  function handleSearchChange(search: string): void {
    setSearch(search);
    setPage(DEFAULT_PAGE);
  }

  function handleFilterChange(
    nextFilters: typeof filters,
  ): void {
    setFilters(nextFilters);
    setPage(DEFAULT_PAGE);
  }

  function handleRemoveFilter(
    key: keyof typeof filters,
  ): void {
    const nextFilters = {
      ...filters,
    };

    delete nextFilters[key];

    handleFilterChange(nextFilters);
  }

  function handleResetFilters(): void {
    clearFilters();
    setPage(DEFAULT_PAGE);
  }

  // ---------------------------------------------------------------------------
  // Pagination Updates
  // ---------------------------------------------------------------------------

  function handlePageChange(nextPage: number): void {
    const totalPages = data?.totalPages ?? 1;

    const safePage = Math.max(
      1,
      Math.min(nextPage, Math.max(totalPages, 1)),
    );

    setPage(safePage);
  }

  // ---------------------------------------------------------------------------
  // Error State
  // ---------------------------------------------------------------------------

  if (query.error) {
    return (
      <div className={className}>
        <ErrorState
          title="Unable to load identities"
          description={
            query.error instanceof Error
              ? query.error.message
              : 'An unexpected error occurred while loading the identity directory.'
          }
          retryAction={{
            label: 'Retry',
            onClick: () => {
              void refetch();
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
      aria-label="Identity directory"
      aria-busy={isFetching}
    >
      <div className="space-y-6">
        {/* Directory Header */}

        <IdentityDirectoryHeader
          totalItems={data?.totalItems ?? 0}
          onRefresh={() => {
            void refetch();
          }}
          isRefreshing={isFetching && !isLoading}
        />

        {/* Search and Filters */}

        <div className="space-y-4">
          <IdentitySearch
            value={filters.search ?? ''}
            onChange={handleSearchChange}
            disabled={isLoading}
          />

          <IdentityFilters
            value={filters}
            onChange={handleFilterChange}
            disabled={isLoading}
          />

          {hasActiveFilters && (
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <IdentityFilterChips
                filters={filters}
                onRemove={handleRemoveFilter}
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

        {/* Loading State */}

        {isLoading ? (
          <IdentityTableSkeleton />
        ) : identities.length === 0 ? (
          /* Empty State */

          <div
            className="rounded-[var(--radius-lg)] border border-dashed border-[var(--border)] px-5 py-8 text-center"
            role="status"
          >
            <p className="text-sm font-medium text-[var(--foreground)]">
              {hasActiveFilters
                ? 'No matching identities'
                : 'No identity records'}
            </p>

            <p className="mt-1 text-sm text-[var(--foreground-muted)]">
              {hasActiveFilters
                ? 'No identity records match the selected search and filters.'
                : 'There are currently no identities to display.'}
            </p>

            {hasActiveFilters && (
              <Button
                type="button"
                variant="outline"
                size="sm"
                className="mt-4"
                onClick={handleResetFilters}
              >
                Clear filters
              </Button>
            )}
          </div>
        ) : (
          /* Identity Records */

          <div className="space-y-4">
            <IdentityTable
              identities={identities}
            />

            <IdentityPagination
              page={data?.page ?? page}
              pageSize={data?.pageSize ?? pageSize}
              totalItems={data?.totalItems ?? 0}
              totalPages={data?.totalPages ?? 1}
              onPageChange={handlePageChange}
              disabled={isFetching}
            />
          </div>
        )}

        {/* Background Refresh Indicator */}

        {isFetching && !isLoading && (
          <p
            className="text-xs text-[var(--foreground-muted)]"
            role="status"
          >
            Refreshing identity information…
          </p>
        )}
      </div>
    </section>
  );
}
