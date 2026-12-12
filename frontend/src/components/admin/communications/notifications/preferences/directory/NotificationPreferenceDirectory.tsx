
'use client';

// -----------------------------------------------------------------------------
// sisiMove — Admin Notification Preference Directory
// -----------------------------------------------------------------------------
//
// Responsibilities:
//
// - Load notification preferences through the directory query hook.
// - Manage local search and preference-status filtering.
// - Display loading, error, empty, and populated states.
// - Refresh the directory through TanStack Query.
// - Forward edit callbacks to the preference table.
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
  useAdminNotificationPreferenceDirectory,
} from '@/features/admin/communications/notifications/hooks/useAdminNotificationPreferences';

import type {
  AdminNotificationPreference,
} from '@/features/admin/communications/notifications';

import {
  NotificationPreferenceDirectoryHeader,
} from './NotificationPreferenceDirectoryHeader';

import {
  NotificationPreferenceSearch,
} from './NotificationPreferenceSearch';

import {
  NotificationPreferenceFilters,
  matchesNotificationPreferenceStatus,
} from './NotificationPreferenceFilters';

import type {
  NotificationPreferenceStatusFilter,
} from './NotificationPreferenceFilters';

import {
  NotificationPreferenceTable,
} from './NotificationPreferenceTable';

import {
  NotificationPreferenceTableSkeleton,
} from './NotificationPreferenceTableSkeleton';

// =============================================================================
// Types
// =============================================================================

export interface NotificationPreferenceDirectoryProps {
  readonly className?: string;

  readonly onEdit?: (
    preference: AdminNotificationPreference,
  ) => void;
}

// =============================================================================
// Notification Preference Directory
// =============================================================================

export function NotificationPreferenceDirectory({
  className,
  onEdit,
}: NotificationPreferenceDirectoryProps) {
  // ---------------------------------------------------------------------------
  // Directory Query
  // ---------------------------------------------------------------------------

  const {
    preferences,
    data,
    query,
    isLoading,
    isFetching,
    refetch,
  } = useAdminNotificationPreferenceDirectory();

  // ---------------------------------------------------------------------------
  // Search State
  // ---------------------------------------------------------------------------

  const [search, setSearch] = useState('');

  // ---------------------------------------------------------------------------
  // Preference Status Filter
  // ---------------------------------------------------------------------------

  const [statusFilter, setStatusFilter] =
    useState<NotificationPreferenceStatusFilter>('ALL');

  // ---------------------------------------------------------------------------
  // Local Search and Filtering
  // ---------------------------------------------------------------------------

  const normalizedSearch = search.trim().toLowerCase();

  const filteredPreferences = preferences.filter(
    (preference: AdminNotificationPreference) => {
      // -----------------------------------------------------------------------
      // Status
      // -----------------------------------------------------------------------

      if (
        !matchesNotificationPreferenceStatus(
          preference,
          statusFilter,
        )
      ) {
        return false;
      }

      // -----------------------------------------------------------------------
      // Search
      // -----------------------------------------------------------------------

      if (!normalizedSearch) {
        return true;
      }

      const searchableValues = [
        preference.publicId,
        preference.memberPublicId,
      ];

      return searchableValues.some((value) =>
        value.toLowerCase().includes(normalizedSearch),
      );
    },
  );

  // ---------------------------------------------------------------------------
  // Directory State
  // ---------------------------------------------------------------------------

  const hasActiveDirectoryFilters =
    search.trim().length > 0 ||
    statusFilter !== 'ALL';

  // ---------------------------------------------------------------------------
  // Search Updates
  // ---------------------------------------------------------------------------

  function handleSearchChange(value: string): void {
    setSearch(value);
  }

  // ---------------------------------------------------------------------------
  // Filter Updates
  // ---------------------------------------------------------------------------

  function handleFilterChange(
    value: NotificationPreferenceStatusFilter,
  ): void {
    setStatusFilter(value);
  }

  // ---------------------------------------------------------------------------
  // Reset Filters
  // ---------------------------------------------------------------------------

  function handleResetFilters(): void {
    setSearch('');
    setStatusFilter('ALL');
  }

  // ---------------------------------------------------------------------------
  // Error State
  // ---------------------------------------------------------------------------

  if (query.error) {
    return (
      <div className={className}>
        <ErrorState
          title="Unable to load notification preferences"
          description={
            query.error instanceof Error
              ? query.error.message
              : 'An unexpected error occurred while loading the notification preference directory.'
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
      aria-label="Notification preference directory"
      aria-busy={isFetching}
    >
      <div className="space-y-6">

        {/* ----------------------------------------------------------------- */}
        {/* Directory Header                                                 */}
        {/* ----------------------------------------------------------------- */}

        <NotificationPreferenceDirectoryHeader
          totalItems={data?.length ?? 0}
          onRefresh={() => {
            void refetch();
          }}
          isRefreshing={isFetching && !isLoading}
        />

        {/* ----------------------------------------------------------------- */}
        {/* Search and Filters                                                */}
        {/* ----------------------------------------------------------------- */}

        <div className="space-y-4">

          <NotificationPreferenceSearch
            value={search}
            onChange={handleSearchChange}
            disabled={isLoading}
          />

          <NotificationPreferenceFilters
            value={statusFilter}
            onChange={handleFilterChange}
            disabled={isLoading}
          />

          {hasActiveDirectoryFilters && (
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">

              <p className="text-sm text-[var(--foreground-secondary)]">
                Showing {filteredPreferences.length.toLocaleString()} of{' '}
                {preferences.length.toLocaleString()} preferences
              </p>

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
        {/* Loading, Empty and Records States                                */}
        {/* ----------------------------------------------------------------- */}

        {isLoading ? (

          /* ---------------------------------------------------------------- */
          /* Loading State                                                    */
          /* ---------------------------------------------------------------- */

          <div className="overflow-x-auto rounded-xl border border-[var(--border)] bg-[var(--surface)]">
            <table className="w-full border-collapse text-left">
              <NotificationPreferenceTableSkeleton
                rows={5}
                columns={6}
              />
            </table>
          </div>

        ) : filteredPreferences.length === 0 ? (

          /* ---------------------------------------------------------------- */
          /* Empty State                                                      */
          /* ---------------------------------------------------------------- */

          <div
            className="rounded-[var(--radius-lg)] border border-dashed border-[var(--border)] px-5 py-8 text-center"
            role="status"
          >
            <p className="text-sm font-medium text-[var(--foreground)]">
              {hasActiveDirectoryFilters
                ? 'No matching notification preferences'
                : 'No notification preferences available'}
            </p>

            <p className="mt-1 text-sm text-[var(--foreground-muted)]">
              {hasActiveDirectoryFilters
                ? 'No preferences match the current search or selected status.'
                : 'There are currently no notification preferences to display.'}
            </p>

            {hasActiveDirectoryFilters && (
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

          /* ---------------------------------------------------------------- */
          /* Preference Records                                               */
          /* ---------------------------------------------------------------- */

          <div className="space-y-4">
            <NotificationPreferenceTable
              preferences={filteredPreferences}
              onEdit={onEdit}
            />
          </div>
        )}

        {/* ----------------------------------------------------------------- */}
        {/* Background Refresh Indicator                                     */}
        {/* ----------------------------------------------------------------- */}

        {isFetching && !isLoading && (
          <p
            className="text-xs text-[var(--foreground-muted)]"
            role="status"
          >
            Refreshing notification preference information…
          </p>
        )}

      </div>
    </section>
  );
}

export default NotificationPreferenceDirectory;
