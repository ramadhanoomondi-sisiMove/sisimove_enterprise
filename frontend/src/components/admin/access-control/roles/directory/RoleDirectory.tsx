'use client';

// -----------------------------------------------------------------------------
// sisiMove Admin — Role Directory
// -----------------------------------------------------------------------------
//
// Responsibilities:
// - Coordinate Role directory components.
// - Load roles through useAdminRoles.
// - Manage API-supported filters.
// - Manage local directory search.
// - Display loading, error, empty and populated states.
// - Refresh role data through TanStack Query.
//
// IMPORTANT:
// - Backend role attributes remain authoritative.
// - Search is client-side.
// - API filters are limited to backend-supported filters.
// - Role details navigation is handled by RoleTableRow.
// - Role activation and deactivation are delegated to parent operations.
//
// -----------------------------------------------------------------------------

import {
  useMemo,
  useState,
} from 'react';

import {
  cn,
} from '@/foundation/utils/cn';

import {
  formatNumber,
} from '@/foundation';

import type {
  AdminRole,
} from '@/features/admin/access-control/roles/models';

import type {
  AdminRoleFilters,
} from '@/features/admin/access-control/roles/models/admin-role-filters.model';

import {
  useAdminRoles,
} from '@/features/admin/access-control/roles/hooks';

import {
  EmptyState,
  ErrorState,
  Spinner,
} from '@/components/ui';

import {
  RoleDirectoryHeader,
} from './RoleDirectoryHeader';

import {
  RoleFilters,
} from './RoleFilters';

import {
  RoleSearch,
} from './RoleSearch';

import {
  RoleTable,
} from './RoleTable';

import {
  RoleTableSkeleton,
} from './RoleTableSkeleton';

// =============================================================================
// Types
// =============================================================================

export interface RoleDirectoryProps {
  readonly className?: string;
  readonly onCreateRole?: () => void;
  readonly onActivate?: (role: AdminRole) => void;
  readonly onDeactivate?: (role: AdminRole) => void;
}

// =============================================================================
// Initial Filters
// =============================================================================

const INITIAL_FILTERS: AdminRoleFilters = {
  orderByDisplayOrder: true,
};

// =============================================================================
// Search Helper
// =============================================================================

function matchesRoleSearch(
  role: AdminRole,
  search: string,
): boolean {
  const normalizedSearch = search.trim().toLowerCase();

  if (!normalizedSearch) {
    return true;
  }

  const searchableValues = [
    role.name,
    role.code,
    role.publicId,
    role.description ?? '',
  ];

  return searchableValues.some((value) =>
    value.toLowerCase().includes(normalizedSearch),
  );
}

// =============================================================================
// Role Directory
// =============================================================================

export function RoleDirectory({
  className,
  onCreateRole,
  onActivate,
  onDeactivate,
}: RoleDirectoryProps) {
  // ---------------------------------------------------------------------------
  // Filter State
  // ---------------------------------------------------------------------------

  const [filters, setFilters] = useState<AdminRoleFilters>(
    INITIAL_FILTERS,
  );

  // ---------------------------------------------------------------------------
  // Search State
  // ---------------------------------------------------------------------------

  const [search, setSearch] = useState('');

  // ---------------------------------------------------------------------------
  // Directory Query
  // ---------------------------------------------------------------------------

  const {
    roles,
    query,
    isLoading,
    isFetching,
    isError,
    refetch,
  } = useAdminRoles(filters);

  // ---------------------------------------------------------------------------
  // Local Search
  // ---------------------------------------------------------------------------

  const filteredRoles = useMemo(
    () =>
      roles.filter((role) =>
        matchesRoleSearch(role, search),
      ),
    [roles, search],
  );

  const hasSearch = search.trim().length > 0;

  // ---------------------------------------------------------------------------
  // Initial Loading
  // ---------------------------------------------------------------------------

  if (isLoading && query.data === undefined) {
    return (
      <section
        aria-label="Role directory"
        aria-busy="true"
        className={cn(
          'flex min-w-0 flex-col gap-6',
          className,
        )}
      >
        <div className="space-y-2">
          <div className="h-6 w-40 animate-pulse rounded bg-[var(--background-muted)]" />
          <div className="h-4 w-72 max-w-full animate-pulse rounded bg-[var(--background-muted)]" />
        </div>

        <RoleTableSkeleton />
      </section>
    );
  }

  // ---------------------------------------------------------------------------
  // Initial Error
  // ---------------------------------------------------------------------------

  if (isError && query.data === undefined) {
    return (
      <div className={cn('min-w-0', className)}>
        <ErrorState
          title="Unable to load roles"
          description={
            query.error instanceof Error
              ? query.error.message
              : 'An unexpected error occurred while loading the role directory.'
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
      aria-label="Role directory"
      aria-busy={isFetching}
      className={cn(
        'flex min-w-0 flex-col gap-5',
        className,
      )}
    >
      {/* ----------------------------------------------------------------- */}
      {/* Directory Header                                                  */}
      {/* ----------------------------------------------------------------- */}

      <RoleDirectoryHeader
        totalCount={roles.length}
        onCreateRole={onCreateRole}
      />

      {/* ----------------------------------------------------------------- */}
      {/* Search and Filters                                                */}
      {/* ----------------------------------------------------------------- */}

      <div className="flex min-w-0 flex-col gap-4">
      <RoleSearch
        value={search}
        onChange={setSearch}
        disabled={isLoading}
      />

        <RoleFilters
          filters={filters}
          onChange={setFilters}
        />

        {hasSearch ? (
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-sm text-[var(--foreground-secondary)]">
              {formatNumber(filteredRoles.length)} matching roles
            </p>

            <button
              type="button"
              onClick={() => setSearch('')}
              className="w-fit text-sm font-medium text-[var(--brand)] transition-colors hover:text-[var(--brand-hover)]"
            >
              Clear search
            </button>
          </div>
        ) : null}
      </div>

      {/* ----------------------------------------------------------------- */}
      {/* Background Refresh                                                */}
      {/* ----------------------------------------------------------------- */}

      {isFetching && !isLoading ? (
        <div
          className="flex items-center gap-2 text-xs text-[var(--foreground-muted)]"
          role="status"
        >
          <Spinner size="xs" />
          Refreshing role information...
        </div>
      ) : null}

      {/* ----------------------------------------------------------------- */}
      {/* Role Records                                                      */}
      {/* ----------------------------------------------------------------- */}

      {filteredRoles.length > 0 ? (
        <RoleTable
          roles={filteredRoles}
          onActivate={onActivate}
          onDeactivate={onDeactivate}
        />
      ) : hasSearch ? (
        <EmptyState
          title="No matching roles"
          description="No roles match your search. Try another name, code, description or public ID."
          secondaryAction={{
            label: 'Clear search',
            onClick: () => setSearch(''),
            variant: 'secondary',
          }}
        />
      ) : (
        <EmptyState
          title="No roles found"
          description="There are no role records matching the selected filters."
          primaryAction={
            onCreateRole
              ? {
                  label: 'Create role',
                  onClick: onCreateRole,
                  variant: 'primary',
                }
              : undefined
          }
          secondaryAction={{
            label: 'Clear filters',
            onClick: () => setFilters(INITIAL_FILTERS),
            variant: 'secondary',
          }}
        />
      )}
    </section>
  );
}

export default RoleDirectory;