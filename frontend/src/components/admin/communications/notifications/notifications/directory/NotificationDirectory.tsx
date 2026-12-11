
'use client';

// -----------------------------------------------------------------------------
// sisiMove — Admin Notification Directory
// -----------------------------------------------------------------------------
//
// Responsibilities:
// - Coordinate Notification directory components.
// - Load notifications through useAdminNotifications.
// - Manage filters through useAdminNotificationFilters.
// - Manage local notification search.
// - Display loading, error, empty, and populated states.
// - Refresh the directory through TanStack Query.
// - Forward notification lifecycle callbacks to the notification table.
// - Expose notification creation through the directory header.
//
// IMPORTANT:
// - The backend GET /notifications endpoint accepts no filter query parameters.
// - Notification filtering is performed locally.
// - Search is performed locally.
// - No unsupported pagination is introduced.
// - Mutation logic remains outside the directory.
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

import {
  useAdminNotifications,
  useAdminNotificationFilters,
} from '@/features/admin/communications/notifications/hooks';

import type {
  AdminNotification,
  AdminNotificationFilters,
} from '@/features/admin/communications/notifications/models';

import {
  AdminNotificationPriority,
  AdminNotificationStatus,
  AdminNotificationType,
} from '@/features/admin/communications/notifications/models';

import {
  NotificationDirectoryHeader,
} from './NotificationDirectoryHeader';

import {
  NotificationSearch,
} from './NotificationSearch';

import {
  NotificationFilters as NotificationFiltersComponent,
} from './NotificationFilters';

import type {
  NotificationFiltersValue,
} from './NotificationFilters';

import {
  NotificationFilterChips,
} from './NotificationFilterChips';

import {
  NotificationTable,
} from './NotificationTable';

import {
  NotificationTableSkeleton,
} from './NotificationTableSkeleton';

// =============================================================================
// Types
// =============================================================================

export interface NotificationDirectoryProps {
  readonly className?: string;

  readonly onCreate?: () => void;

  readonly onSend?: (notification: AdminNotification) => void;

  readonly onMarkAsRead?: (notification: AdminNotification) => void;

  readonly onFail?: (notification: AdminNotification) => void;

  readonly onCancel?: (notification: AdminNotification) => void;
}

// =============================================================================
// Notification Directory
// =============================================================================

export function NotificationDirectory({
  className,
  onCreate,
  onSend,
  onMarkAsRead,
  onFail,
  onCancel,
}: NotificationDirectoryProps) {
  // ---------------------------------------------------------------------------
  // Directory Query
  // ---------------------------------------------------------------------------

  const {
    notifications,
    query,
    isLoading,
    isFetching,
    refetch,
  } = useAdminNotifications();

  // ---------------------------------------------------------------------------
  // Filter State
  // ---------------------------------------------------------------------------

  const {
    filters,
    setFilters,
    resetFilters,
    hasActiveFilters,
    filteredNotifications,
  } = useAdminNotificationFilters(notifications);

  // ---------------------------------------------------------------------------
  // Search State
  // ---------------------------------------------------------------------------

  const [search, setSearch] = useState('');

  // ---------------------------------------------------------------------------
  // Adapt Hook Filters to Directory Filter Controls
  // ---------------------------------------------------------------------------

  const filterValue = useMemo<NotificationFiltersValue>(
    () => ({
      type: filters.type ?? 'ALL',
      status: filters.status ?? 'ALL',
      priority: filters.priority ?? 'ALL',
    }),
    [
      filters.type,
      filters.status,
      filters.priority,
    ],
  );

  // ---------------------------------------------------------------------------
  // Local Search
  // ---------------------------------------------------------------------------

  const filteredRecords = useMemo(() => {
    const normalizedSearch = search.trim().toLowerCase();

    if (!normalizedSearch) {
      return filteredNotifications;
    }

    return filteredNotifications.filter(
      (notification: AdminNotification) => {
        const searchableValues = [
          notification.publicId,
          notification.recipientPublicId,
          notification.title,
          notification.body,
          notification.type,
          notification.priority,
          notification.status,
          notification.referenceType,
          notification.referencePublicId,
          notification.eventType,
          notification.eventPublicId,
        ];

        return searchableValues.some(
          (value) =>
            value?.toLowerCase().includes(normalizedSearch),
        );
      },
    );
  }, [filteredNotifications, search]);

  // ---------------------------------------------------------------------------
  // Directory State
  // ---------------------------------------------------------------------------

  const hasActiveDirectoryFilters =
    hasActiveFilters || search.trim().length > 0;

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
    nextValue: NotificationFiltersValue,
  ): void {
    const nextFilters: AdminNotificationFilters = {
      ...filters,

      type:
        nextValue.type === 'ALL'
          ? undefined
          : nextValue.type as AdminNotificationType,

      status:
        nextValue.status === 'ALL'
          ? undefined
          : nextValue.status as AdminNotificationStatus,

      priority:
        nextValue.priority === 'ALL'
          ? undefined
          : nextValue.priority as AdminNotificationPriority,
    };

    setFilters(nextFilters);
  }

  // ---------------------------------------------------------------------------
  // Reset Filters
  // ---------------------------------------------------------------------------

  function handleResetFilters(): void {
    resetFilters();
    setSearch('');
  }

  // ---------------------------------------------------------------------------
  // Error State
  // ---------------------------------------------------------------------------

  if (query.error) {
    return (
      <div className={className}>
        <ErrorState
          title="Unable to load notifications"
          description={
            query.error instanceof Error
              ? query.error.message
              : 'An unexpected error occurred while loading the notification directory.'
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
      aria-label="Notification directory"
      aria-busy={isFetching}
    >
      <div className="space-y-6">

        {/* ----------------------------------------------------------------- */}
        {/* Directory Header                                                 */}
        {/* ----------------------------------------------------------------- */}

        <NotificationDirectoryHeader
          totalNotifications={notifications.length}
          onCreate={onCreate}
          onRefresh={() => {
            void refetch();
          }}
          isRefreshing={isFetching && !isLoading}
        />

        {/* ----------------------------------------------------------------- */}
        {/* Search and Filters                                                */}
        {/* ----------------------------------------------------------------- */}

        <div className="space-y-4">

          <NotificationSearch
            value={search}
            onChange={handleSearchChange}
            disabled={isLoading}
          />

          <NotificationFiltersComponent
            value={filterValue}
            onChange={handleFilterChange}
            disabled={isLoading}
          />

          {hasActiveDirectoryFilters && (
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">

              <NotificationFilterChips
                value={filterValue}
                onChange={handleFilterChange}
                disabled={isLoading}
              />

              <Button
                type="button"
                variant="ghost"
                size="sm"
                disabled={isLoading}
                onClick={handleResetFilters}
              >
                Reset filters
              </Button>

            </div>
          )}

        </div>

        {/* ----------------------------------------------------------------- */}
        {/* Loading, Empty and Populated States                               */}
        {/* ----------------------------------------------------------------- */}

        {isLoading ? (
          <NotificationTableSkeleton />
        ) : filteredRecords.length === 0 ? (

          <div
            className="rounded-[var(--radius-lg)] border border-dashed border-[var(--border)] px-5 py-8 text-center"
            role="status"
          >
            <p className="text-sm font-medium text-[var(--foreground)]">
              {hasActiveDirectoryFilters
                ? 'No matching notifications'
                : 'No notifications available'}
            </p>

            <p className="mt-1 text-sm text-[var(--foreground-muted)]">
              {hasActiveDirectoryFilters
                ? 'No notifications match the current search or selected filters.'
                : 'There are currently no notifications to display.'}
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

          <div className="space-y-4">

            <NotificationTable
              notifications={filteredRecords}
              onSend={onSend}
              onMarkAsRead={onMarkAsRead}
              onFail={onFail}
              onCancel={onCancel}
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
            Refreshing notification information…
          </p>
        )}

      </div>
    </section>
  );
}

export default NotificationDirectory;
