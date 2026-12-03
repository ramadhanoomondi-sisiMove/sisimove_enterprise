
'use client';

import { useMemo, useState } from 'react';

import type { AdminAuthentication } from '@/features/admin/security/authentications/models';

import { useAdminAuthentications } from '@/features/admin/security/authentications/hooks/useAdminAuthentications';
import { useAdminAuthenticationFilters } from '@/features/admin/security/authentications/hooks/useAdminAuthenticationFilters';

import { AuthenticationErrorState } from '../shared/AuthenticationErrorState';
import { AuthenticationLoadingState } from '../shared/AuthenticationLoadingState';

import { AuthenticationDirectoryHeader } from './AuthenticationDirectoryHeader';
import { AuthenticationSearch } from './AuthenticationSearch';
import { AuthenticationFilters } from './AuthenticationFilters';
import { AuthenticationFilterChips } from './AuthenticationFilterChips';
import { AuthenticationTable } from './AuthenticationTable';
import { AuthenticationTableSkeleton } from './AuthenticationTableSkeleton';
import { AuthenticationPagination } from './AuthenticationPagination';

// =============================================================================
// Types
// =============================================================================

export interface AuthenticationDirectoryProps {
  readonly authenticationPublicIds: readonly string[];

  readonly getDetailHref: (
    authentication: AdminAuthentication,
  ) => string;

  readonly getIdentityHref: (
    identityPublicId: string,
  ) => string;

  readonly pageSize?: number;
  readonly className?: string;
}

// =============================================================================
// Helpers
// =============================================================================

function resolvePageSize(value: number | undefined): number {
  if (value === undefined || !Number.isFinite(value)) {
    return 10;
  }

  return Math.max(1, Math.floor(value));
}

// =============================================================================
// Component
// =============================================================================

export function AuthenticationDirectory({
  authenticationPublicIds,
  getDetailHref,
  getIdentityHref,
  pageSize: initialPageSize,
  className,
}: AuthenticationDirectoryProps) {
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
  // Authentication Filters
  // ---------------------------------------------------------------------------

  const {
    filters,
    updateFilters,
    resetFilters,
    applyFilters,
  } = useAdminAuthenticationFilters();

  // ---------------------------------------------------------------------------
  // Pagination State
  // ---------------------------------------------------------------------------

  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(
    () => resolvePageSize(initialPageSize),
  );

  // ---------------------------------------------------------------------------
  // Filtered Records
  // ---------------------------------------------------------------------------

  const filteredAuthentications = useMemo(
    () => applyFilters(authentications),
    [applyFilters, authentications],
  );

  // ---------------------------------------------------------------------------
  // Pagination Calculations
  // ---------------------------------------------------------------------------

  const totalPages = Math.max(
    1,
    Math.ceil(filteredAuthentications.length / pageSize),
  );

  const currentPage = Math.min(page, totalPages);

  const paginatedAuthentications = useMemo(() => {
    const start = (currentPage - 1) * pageSize;

    return filteredAuthentications.slice(
      start,
      start + pageSize,
    );
  }, [
    currentPage,
    filteredAuthentications,
    pageSize,
  ]);

  // ---------------------------------------------------------------------------
  // Filter State
  // ---------------------------------------------------------------------------

  const hasActiveFilters = Boolean(
    filters.search?.trim() ||
    filters.statuses?.length ||
    filters.passwordMustChange !== undefined ||
    filters.minimumFailedAuthenticationCount !== undefined ||
    filters.maximumFailedAuthenticationCount !== undefined ||
    filters.createdAtFrom ||
    filters.createdAtTo,
  );

  // ---------------------------------------------------------------------------
  // Event Handlers
  // ---------------------------------------------------------------------------

  const handleFilterChange = (
    changes: Partial<typeof filters>,
  ) => {
    updateFilters(changes);
    setPage(1);
  };

  const handleResetFilters = () => {
    resetFilters();
    setPage(1);
  };

  const handlePageChange = (nextPage: number) => {
    setPage(Math.min(Math.max(1, nextPage), totalPages));
  };

  const handlePageSizeChange = (nextPageSize: number) => {
    if (!Number.isFinite(nextPageSize) || nextPageSize < 1) {
      return;
    }

    setPageSize(Math.floor(nextPageSize));
    setPage(1);
  };

  // ---------------------------------------------------------------------------
  // Initial Loading State
  // ---------------------------------------------------------------------------

  if (isLoading && requestedCount > 0 && loadedCount === 0) {
    return (
      <AuthenticationLoadingState
        label="Loading authentication records..."
      />
    );
  }

  // ---------------------------------------------------------------------------
  // Error State
  // ---------------------------------------------------------------------------

  if (isError && loadedCount === 0 && requestedCount > 0) {
    return (
      <AuthenticationErrorState
        title="Unable to load authentication records"
        description="The authentication records could not be retrieved. Please try again."
        onRetry={refetch}
        retryLabel="Try again"
      />
    );
  }

  // ---------------------------------------------------------------------------
  // Directory
  // ---------------------------------------------------------------------------

  return (
    <section
      className={className}
      aria-label="Authentication directory"
    >
      <div className="space-y-6">
        {/* Directory Header */}
        <AuthenticationDirectoryHeader
          totalCount={filteredAuthentications.length}
          loadedCount={loadedCount}
          requestedCount={requestedCount}
          isFetching={isFetching}
          hasPartialErrors={errors.length > 0}
        />

        {/* Search and Filters */}
        <div className="space-y-4">
          <AuthenticationSearch
            value={filters.search ?? ''}
            onChange={(search) =>
              handleFilterChange({ search })
            }
          />

          <AuthenticationFilters
            filters={filters}
            onChange={handleFilterChange}
            onReset={handleResetFilters}
          />

          {hasActiveFilters && (
            <AuthenticationFilterChips
              filters={filters}
              onChange={handleFilterChange}
              onClear={handleResetFilters}
            />
          )}
        </div>

        {/* Partial Loading Errors */}
        {errors.length > 0 && (
          <div
            role="status"
            className="rounded-lg border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-900"
          >
            Some authentication records could not be loaded.
            Showing the records that were retrieved successfully.
          </div>
        )}

        {/* Background Refresh */}
        {isFetching && loadedCount > 0 && (
          <p
            role="status"
            className="text-sm text-muted-foreground"
          >
            Refreshing authentication records...
          </p>
        )}

        {/* Authentication Table */}
        {isLoading && loadedCount === 0 ? (
          <AuthenticationTableSkeleton rows={pageSize} />
        ) : (
          <AuthenticationTable
            authentications={paginatedAuthentications}
            getDetailHref={getDetailHref}
            getIdentityHref={getIdentityHref}
            hasActiveFilters={hasActiveFilters}
          />
        )}

        {/* Pagination */}
        <AuthenticationPagination
          page={currentPage}
          pageSize={pageSize}
          totalItems={filteredAuthentications.length}
          totalPages={totalPages}
          onPageChange={handlePageChange}
          onPageSizeChange={handlePageSizeChange}
        />
      </div>
    </section>
  );
}
