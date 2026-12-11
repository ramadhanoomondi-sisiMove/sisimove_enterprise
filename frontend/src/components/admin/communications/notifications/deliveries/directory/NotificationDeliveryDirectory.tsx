
'use client';

// -----------------------------------------------------------------------------
// SisiMove — Admin Notification Delivery Directory
// -----------------------------------------------------------------------------
//
// Responsibilities:
// - Retrieve notifications with their nested delivery records.
// - Flatten deliveries while preserving parent notification context.
// - Search and filter delivery records locally.
// - Connect delivery lifecycle operations.
// - Handle loading, error and empty states.
// - Refresh notification data after delivery operations.
//
// -----------------------------------------------------------------------------

import {
  useMemo,
  useState,
} from 'react';

import {
  useAdminNotificationDeliveryOperations,
  useAdminNotifications,
} from '@/features/admin/communications/notifications/hooks';

import {
  NotificationDeliveryDirectoryHeader,
} from './NotificationDeliveryDirectoryHeader';

import {
  NotificationDeliveryFilters,
  type NotificationDeliveryFiltersValue,
} from './NotificationDeliveryFilters';

import {
  NotificationDeliveryTable,
} from './NotificationDeliveryTable';

import {
  NotificationDeliveryTableSkeleton,
} from './NotificationDeliveryTableSkeleton';

import type {
  NotificationDeliveryTableRowItem,
} from './NotificationDeliveryTableRow';

// =============================================================================
// Constants
// =============================================================================

const DEFAULT_FILTERS: NotificationDeliveryFiltersValue = {
  channel: 'ALL',
  status: 'ALL',
};

// =============================================================================
// Component
// =============================================================================

export function NotificationDeliveryDirectory() {
  // ---------------------------------------------------------------------------
  // Notification Query
  // ---------------------------------------------------------------------------

  const {
    notifications,
    isLoading,
    isFetching,
    isError,
    error,
    refetch,
  } = useAdminNotifications();

  // ---------------------------------------------------------------------------
  // Delivery Operations
  // ---------------------------------------------------------------------------

  const deliveryOperations =
    useAdminNotificationDeliveryOperations();

  // ---------------------------------------------------------------------------
  // Local State
  // ---------------------------------------------------------------------------

  const [search, setSearch] = useState('');

  const [filters, setFilters] =
    useState<NotificationDeliveryFiltersValue>(
      DEFAULT_FILTERS,
    );

  // ---------------------------------------------------------------------------
  // Flatten Nested Deliveries
  // ---------------------------------------------------------------------------

  const deliveries = useMemo<NotificationDeliveryTableRowItem[]>(
    () =>
      notifications.flatMap((notification) =>
        notification.deliveries.map((delivery) => ({
          ...delivery,
          notificationPublicId: notification.publicId,
          notificationTitle: notification.title,
          recipientPublicId: notification.recipientPublicId,
        })),
      ),
    [notifications],
  );

  // ---------------------------------------------------------------------------
  // Search and Filtering
  // ---------------------------------------------------------------------------

  const filteredDeliveries = useMemo(() => {
    const normalizedSearch = search.trim().toLowerCase();

    return deliveries.filter((delivery) => {
      if (normalizedSearch) {
        const searchableValues = [
          delivery.publicId,
          delivery.notificationPublicId,
          delivery.notificationTitle,
          delivery.recipientPublicId,
          delivery.channel,
          delivery.status,
          delivery.providerReference,
          delivery.failureReason,
        ];

        const matchesSearch = searchableValues.some(
          (value) =>
            value?.toLowerCase().includes(normalizedSearch) ?? false,
        );

        if (!matchesSearch) {
          return false;
        }
      }

      if (
        filters.channel !== 'ALL' &&
        delivery.channel !== filters.channel
      ) {
        return false;
      }

      if (
        filters.status !== 'ALL' &&
        delivery.status !== filters.status
      ) {
        return false;
      }

      return true;
    });
  }, [deliveries, filters, search]);

  // ---------------------------------------------------------------------------
  // Filter Updates
  // ---------------------------------------------------------------------------

  const handleFiltersChange = (
    nextFilters: NotificationDeliveryFiltersValue,
  ) => {
    setFilters(nextFilters);
  };

  // ---------------------------------------------------------------------------
  // Delivery Lifecycle Operations
  // ---------------------------------------------------------------------------

  const handleSend = (
    delivery: NotificationDeliveryTableRowItem,
  ) => {
    deliveryOperations.send.mutate({
      notificationPublicId: delivery.notificationPublicId,
      deliveryPublicId: delivery.publicId,
    });
  };

  const handleDeliver = (
    delivery: NotificationDeliveryTableRowItem,
  ) => {
    deliveryOperations.deliver.mutate({
      notificationPublicId: delivery.notificationPublicId,
      deliveryPublicId: delivery.publicId,
    });
  };

  const handleFail = (
    delivery: NotificationDeliveryTableRowItem,
  ) => {
    const failureReason = window.prompt(
      'Enter the reason for marking this delivery as failed:',
    );

    if (!failureReason?.trim()) {
      return;
    }

    deliveryOperations.fail.mutate({
      notificationPublicId: delivery.notificationPublicId,
      deliveryPublicId: delivery.publicId,
      request: {
        failureReason: failureReason.trim(),
      },
    });
  };

  const handleCancel = (
    delivery: NotificationDeliveryTableRowItem,
  ) => {
    deliveryOperations.cancel.mutate({
      notificationPublicId: delivery.notificationPublicId,
      deliveryPublicId: delivery.publicId,
    });
  };

  // ---------------------------------------------------------------------------
  // Render
  // ---------------------------------------------------------------------------

  return (
    <div className="space-y-6">

      {/* Directory Header */}

      <NotificationDeliveryDirectoryHeader
        totalDeliveries={deliveries.length}
        isRefreshing={isFetching}
        onRefresh={() => {
          void refetch();
        }}
      />

      {/* Search */}

      <div className="space-y-2">
        <label
          htmlFor="notification-delivery-search"
          className="text-sm font-medium text-[var(--foreground)]"
        >
          Search deliveries
        </label>

        <input
          id="notification-delivery-search"
          type="search"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          placeholder="Search delivery ID, notification, recipient or provider reference..."
          className="w-full rounded-lg border border-[var(--border)] bg-[var(--surface)] px-3 py-2.5 text-sm text-[var(--foreground)] outline-none transition-colors placeholder:text-[var(--foreground-secondary)] focus:border-[var(--primary)]"
        />
      </div>

      {/* Filters */}

      <NotificationDeliveryFilters
        value={filters}
        onChange={handleFiltersChange}
        disabled={isLoading}
      />

      {/* Loading State */}

      {isLoading && (
        <NotificationDeliveryTableSkeleton rows={5} />
      )}

      {/* Error State */}

      {!isLoading && isError && (
        <div
          role="alert"
          className="rounded-xl border border-[var(--danger)]/30 bg-[var(--surface)] px-5 py-4"
        >
          <h3 className="text-sm font-semibold text-[var(--danger)]">
            Unable to load notification deliveries
          </h3>

          <p className="mt-1 text-sm text-[var(--foreground-secondary)]">
            {error?.message ||
              'An unexpected error occurred while loading delivery records.'}
          </p>

          <button
            type="button"
            onClick={() => {
              void refetch();
            }}
            className="mt-3 text-sm font-semibold text-[var(--brand)] hover:underline"
          >
            Try again
          </button>
        </div>
      )}

      {/* Delivery Table */}

      {!isLoading && !isError && (
        <NotificationDeliveryTable
          deliveries={filteredDeliveries}
          onSend={handleSend}
          onDeliver={handleDeliver}
          onFail={handleFail}
          onCancel={handleCancel}
        />
      )}

      {/* Filter Summary */}

      {!isLoading && !isError && deliveries.length > 0 && (
        <p className="text-xs text-[var(--foreground-secondary)]">
          Showing {filteredDeliveries.length.toLocaleString()} of{' '}
          {deliveries.length.toLocaleString()} deliveries.
        </p>
      )}

    </div>
  );
}

export default NotificationDeliveryDirectory;
