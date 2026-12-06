'use client';

// -----------------------------------------------------------------------------
// sisiMove — Permission Directory
// -----------------------------------------------------------------------------
//
// Responsibilities:
// - Coordinate Permission directory components.
// - Load permissions through useAdminPermissions.
// - Manage local directory search.
// - Display loading, error, empty and populated states.
// - Refresh the directory through TanStack Query.
//
// IMPORTANT:
// - The backend returns the complete permission collection.
// - Search is client-side because GET /permissions has no search DTO.
// - No server-side pagination or filtering is assumed.
// - Backend permission attributes remain authoritative.
//
// -----------------------------------------------------------------------------

import {
  useMemo,
  useState,
} from 'react';

import {
  Button,
  ErrorState,
} from '@/components/ui';

import type {
  AdminPermission,
} from '@/features/admin/access-control/permissions/models';

import {
  useAdminPermissions,
} from '@/features/admin/access-control/permissions/hooks';

import {
  PermissionDirectoryHeader,
} from './PermissionDirectoryHeader';

import {
  PermissionSearch,
} from './PermissionSearch';

import {
  PermissionTable,
} from './PermissionTable';

import {
  PermissionTableSkeleton,
} from './PermissionTableSkeleton';

// -----------------------------------------------------------------------------
// Types
// -----------------------------------------------------------------------------

export interface PermissionDirectoryProps {
  readonly className?: string;
  readonly onCreatePermission?: () => void;
  readonly onActivatePermission?: (
    permission: AdminPermission,
  ) => void;
  readonly onDeactivatePermission?: (
    permission: AdminPermission,
  ) => void;
}

// -----------------------------------------------------------------------------
// Helpers
// -----------------------------------------------------------------------------

function matchesPermissionSearch(
  permission: AdminPermission,
  search: string,
): boolean {
  const normalizedSearch = search.trim().toLowerCase();

  if (!normalizedSearch) {
    return true;
  }

  const searchableValues = [
    permission.name,
    permission.code,
    permission.resource,
    permission.action,
    permission.description ?? '',
    permission.publicId,
  ];

  return searchableValues.some((value) =>
    value.toLowerCase().includes(normalizedSearch),
  );
}

// -----------------------------------------------------------------------------
// Permission Directory
// -----------------------------------------------------------------------------

export function PermissionDirectory({
  className,
  onCreatePermission,
  onActivatePermission,
  onDeactivatePermission,
}: PermissionDirectoryProps) {
  // ---------------------------------------------------------------------------
  // Search State
  // ---------------------------------------------------------------------------

  const [search, setSearch] = useState('');

  // ---------------------------------------------------------------------------
  // Directory Query
  // ---------------------------------------------------------------------------

  const {
    permissions,
    query,
    isLoading,
    isFetching,
    refetch,
  } = useAdminPermissions();

  // ---------------------------------------------------------------------------
  // Local Search
  // ---------------------------------------------------------------------------

  const filteredPermissions = useMemo(
    () =>
      permissions.filter((permission) =>
        matchesPermissionSearch(permission, search),
      ),
    [permissions, search],
  );

  const hasSearch = search.trim().length > 0;

  // ---------------------------------------------------------------------------
  // Error State
  // ---------------------------------------------------------------------------

  if (query.error && query.data === undefined) {
    return (
      <div className={className}>
        <ErrorState
          title="Unable to load permissions"
          description={
            query.error instanceof Error
              ? query.error.message
              : 'An unexpected error occurred while loading the permission directory.'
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
      aria-label="Permission directory"
      aria-busy={isFetching}
    >
      <div className="space-y-6">
        {/* ----------------------------------------------------------------- */}
        {/* Directory Header                                                  */}
        {/* ----------------------------------------------------------------- */}

        <PermissionDirectoryHeader
          totalItems={permissions.length}
          onRefresh={() => {
            void refetch();
          }}
          isRefreshing={isFetching && !isLoading}
          onCreatePermission={onCreatePermission}
        />

        {/* ----------------------------------------------------------------- */}
        {/* Search                                                            */}
        {/* ----------------------------------------------------------------- */}

        <div className="space-y-3">
          <PermissionSearch
            value={search}
            onChange={setSearch}
            disabled={isLoading}
          />

          {hasSearch ? (
            <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-sm text-[var(--foreground-secondary)]">
                {filteredPermissions.length.toLocaleString('en-KE')}
                {' '}
                matching permissions
              </p>

              <Button
                type="button"
                variant="ghost"
                size="sm"
                onClick={() => setSearch('')}
              >
                Clear search
              </Button>
            </div>
          ) : null}
        </div>

        {/* ----------------------------------------------------------------- */}
        {/* Loading State                                                     */}
        {/* ----------------------------------------------------------------- */}

        {isLoading ? (
          <PermissionTableSkeleton />
        ) : filteredPermissions.length === 0 ? (
          /* ---------------------------------------------------------------- */
          /* Empty State                                                     */
          /* ---------------------------------------------------------------- */

          <div
            className="rounded-[var(--radius-lg)] border border-dashed border-[var(--border)] px-5 py-8 text-center"
            role="status"
          >
            <p className="text-sm font-medium text-[var(--foreground)]">
              {hasSearch
                ? 'No matching permissions'
                : 'No permission records'}
            </p>

            <p className="mt-1 text-sm text-[var(--foreground-muted)]">
              {hasSearch
                ? 'No permissions match your search. Try a different name, code, resource or action.'
                : 'There are currently no permissions to display.'}
            </p>

            {hasSearch ? (
              <Button
                type="button"
                variant="outline"
                size="sm"
                className="mt-4"
                onClick={() => setSearch('')}
              >
                Clear search
              </Button>
            ) : onCreatePermission ? (
              <Button
                type="button"
                size="sm"
                className="mt-4"
                onClick={onCreatePermission}
              >
                Create permission
              </Button>
            ) : null}
          </div>
        ) : (
          /* ---------------------------------------------------------------- */
          /* Permission Records                                              */
          /* ---------------------------------------------------------------- */

          <div className="space-y-4">
            <PermissionTable
              permissions={filteredPermissions}
              onActivate={onActivatePermission}
              onDeactivate={onDeactivatePermission}
            />
          </div>
        )}

        {/* ----------------------------------------------------------------- */}
        {/* Background Refresh Indicator                                      */}
        {/* ----------------------------------------------------------------- */}

        {isFetching && !isLoading ? (
          <p
            className="text-xs text-[var(--foreground-muted)]"
            role="status"
          >
            Refreshing permission information...
          </p>
        ) : null}
      </div>
    </section>
  );
}

export default PermissionDirectory;