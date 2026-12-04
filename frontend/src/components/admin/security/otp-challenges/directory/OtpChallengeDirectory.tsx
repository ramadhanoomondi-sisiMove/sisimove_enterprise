
'use client';

import {
  Button,
  ErrorState,
} from '@/components/ui';

import {
  useAdminOtpChallengeFilters,
  useAdminOtpChallenges,
} from '@/features/admin/security/otp-challenges/hooks';

import type {
  AdminOtpChallengeFilters,
} from '@/features/admin/security/otp-challenges/models';

import { OtpChallengeDirectoryHeader } from './OtpChallengeDirectoryHeader';
import { OtpChallengeFilterChips } from './OtpChallengeFilterChips';
import { OtpChallengeFilters } from './OtpChallengeFilters';
import { OtpChallengePagination } from './OtpChallengePagination';
import { OtpChallengeSearch } from './OtpChallengeSearch';
import { OtpChallengeTable } from './OtpChallengeTable';
import { OtpChallengeTableSkeleton } from './OtpChallengeTableSkeleton';

export interface OtpChallengeDirectoryProps {
  readonly className?: string;
}

export function OtpChallengeDirectory({
  className,
}: OtpChallengeDirectoryProps) {
  const {
    challenges,
    query,
  } = useAdminOtpChallenges();

  // The hook owns filtering, sorting and pagination.
  const {
    filters,
    directory,
    setSearch,
    setStatus,
    setPurpose,
    setCreatedFrom,
    setCreatedTo,
    setExpired,
    setPage,
    setPageSize,
    resetFilters,
  } = useAdminOtpChallengeFilters(challenges);

  // ---------------------------------------------------------------------------
  // Active Filter Summary
  // ---------------------------------------------------------------------------

  const activeFilterCount = [
    filters.search.trim().length > 0,
    filters.status !== null,
    filters.purpose !== null,
    filters.createdFrom !== null,
    filters.createdTo !== null,
    filters.expired !== null,
  ].filter(Boolean).length;

  const hasActiveFilters = activeFilterCount > 0;

  // ---------------------------------------------------------------------------
  // Filter Updates
  // ---------------------------------------------------------------------------

  function handleFilterChange(
    changes: Partial<AdminOtpChallengeFilters>,
  ): void {
    if ('search' in changes && changes.search !== undefined) {
      setSearch(changes.search);
    }

    if ('status' in changes && changes.status !== undefined) {
      setStatus(changes.status);
    }

    if ('purpose' in changes && changes.purpose !== undefined) {
      setPurpose(changes.purpose);
    }

    if ('createdFrom' in changes && changes.createdFrom !== undefined) {
      setCreatedFrom(changes.createdFrom);
    }

    if ('createdTo' in changes && changes.createdTo !== undefined) {
      setCreatedTo(changes.createdTo);
    }

    if ('expired' in changes && changes.expired !== undefined) {
      setExpired(changes.expired);
    }
  }

  function handleResetFilters(): void {
    resetFilters();
  }

  // ---------------------------------------------------------------------------
  // Error State
  // ---------------------------------------------------------------------------

  if (query.error) {
    return (
      <div className={className}>
        <ErrorState
          title="Unable to load OTP challenges"
          description={
            query.error instanceof Error
              ? query.error.message
              : 'An unexpected error occurred while loading the OTP challenge directory.'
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
      aria-label="OTP challenge directory"
    >
      <div className="space-y-6">
        <OtpChallengeDirectoryHeader
          totalChallenges={challenges.length}
          filteredChallenges={directory.totalItems}
          activeFilterCount={activeFilterCount}
        />

        <div className="space-y-4">
          <OtpChallengeSearch
            value={filters.search}
            onChange={setSearch}
            disabled={query.isLoading}
          />

          <OtpChallengeFilters
            filters={filters}
            onChange={handleFilterChange}
            disabled={query.isLoading}
          />

          {hasActiveFilters && (
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <OtpChallengeFilterChips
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

        {query.isLoading ? (
          <OtpChallengeTableSkeleton />
        ) : challenges.length === 0 ? (
          <div
            className="rounded-[var(--radius-lg)] border border-dashed border-[var(--border)] px-5 py-8 text-center"
            role="status"
          >
            <p className="text-sm font-medium text-[var(--foreground)]">
              No active OTP challenges
            </p>

            <p className="mt-1 text-sm text-[var(--foreground-muted)]">
              There are currently no active challenges to display.
            </p>
          </div>
        ) : directory.totalItems === 0 ? (
          <div
            className="rounded-[var(--radius-lg)] border border-dashed border-[var(--border)] px-5 py-4 text-center"
            role="status"
          >
            <p className="text-sm font-medium text-[var(--foreground)]">
              No matching OTP challenges
            </p>

            <p className="mt-1 text-sm text-[var(--foreground-muted)]">
              No challenges match the selected search and filters.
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
          <>
            <OtpChallengeTable
              challenges={directory.items}
            />

            <OtpChallengePagination
              page={directory.currentPage}
              pageSize={directory.pageSize}
              totalItems={directory.totalItems}
              onPageChange={setPage}
              onPageSizeChange={setPageSize}
            />
          </>
        )}

        {query.isFetching && !query.isLoading && (
          <p
            className="text-xs text-[var(--foreground-muted)]"
            role="status"
          >
            Refreshing OTP challenge information…
          </p>
        )}
      </div>
    </section>
  );
}
