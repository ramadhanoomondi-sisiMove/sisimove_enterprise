
'use client';

import {
  useMemo,
  useState,
} from 'react';

import type {
  AdminNotification,
} from '../models/admin-notification.model';

import type {
  AdminNotificationFilters,
} from '../models/admin-notification-filters.model';

import {
  DEFAULT_ADMIN_NOTIFICATION_FILTERS,
} from '../models/admin-notification-filters.model';

// =============================================================================
// Helpers
// =============================================================================

function matchesSearch(
  notification: AdminNotification,
  search: string,
): boolean {
  const searchableValues = [
    notification.publicId,
    notification.recipientPublicId,
    notification.title,
    notification.body,
    notification.referenceType,
    notification.referencePublicId,
    notification.eventType,
    notification.eventPublicId,
  ];

  const normalizedSearch = search.toLowerCase();

  return searchableValues.some(
    (value) =>
      value?.toLowerCase().includes(normalizedSearch) ?? false,
  );
}

function matchesDateRange(
  createdAt: string,
  createdFrom?: string,
  createdTo?: string,
): boolean {
  const timestamp = new Date(createdAt).getTime();

  if (Number.isNaN(timestamp)) {
    return false;
  }

  if (createdFrom) {
    const from = new Date(createdFrom).getTime();

    if (!Number.isNaN(from) && timestamp < from) {
      return false;
    }
  }

  if (createdTo) {
    const to = new Date(createdTo);

    if (!Number.isNaN(to.getTime())) {
      to.setHours(23, 59, 59, 999);

      if (timestamp > to.getTime()) {
        return false;
      }
    }
  }

  return true;
}

// =============================================================================
// Hook
// =============================================================================

export function useAdminNotificationFilters(
  notifications: readonly AdminNotification[],
) {
  const [filters, setFilters] =
    useState<AdminNotificationFilters>(
      DEFAULT_ADMIN_NOTIFICATION_FILTERS,
    );

  // ===========================================================================
  // Filter Updates
  // ===========================================================================

  const updateFilters = (
    updates: Partial<AdminNotificationFilters>,
  ) => {
    setFilters((currentFilters) => ({
      ...currentFilters,
      ...updates,
    }));
  };

  const updateFilter = <K extends keyof AdminNotificationFilters>(
    key: K,
    value: AdminNotificationFilters[K],
  ) => {
    setFilters((currentFilters) => ({
      ...currentFilters,
      [key]: value,
    }));
  };

  const resetFilters = () => {
    setFilters(DEFAULT_ADMIN_NOTIFICATION_FILTERS);
  };

  // ===========================================================================
  // Filtered Notifications
  // ===========================================================================

  const filteredNotifications = useMemo(() => {
    return notifications.filter((notification) => {
      // -----------------------------------------------------------------------
      // Search
      // -----------------------------------------------------------------------

      if (filters.search?.trim()) {
        if (!matchesSearch(notification, filters.search.trim())) {
          return false;
        }
      }

      // -----------------------------------------------------------------------
      // Notification Type
      // -----------------------------------------------------------------------

      if (
        filters.type &&
        notification.type !== filters.type
      ) {
        return false;
      }

      // -----------------------------------------------------------------------
      // Priority
      // -----------------------------------------------------------------------

      if (
        filters.priority &&
        notification.priority !== filters.priority
      ) {
        return false;
      }

      // -----------------------------------------------------------------------
      // Notification Status
      // -----------------------------------------------------------------------

      if (
        filters.status &&
        notification.status !== filters.status
      ) {
        return false;
      }

      // -----------------------------------------------------------------------
      // Recipient
      // -----------------------------------------------------------------------

      if (
        filters.recipientPublicId &&
        notification.recipientPublicId !== filters.recipientPublicId
      ) {
        return false;
      }

      // -----------------------------------------------------------------------
      // Delivery Presence
      // -----------------------------------------------------------------------

      if (
        filters.hasDeliveries !== undefined &&
        notification.hasDeliveries !== filters.hasDeliveries
      ) {
        return false;
      }

      // -----------------------------------------------------------------------
      // Delivery Channel
      // -----------------------------------------------------------------------

      if (
        filters.channel &&
        !notification.deliveries.some(
          (delivery) => delivery.channel === filters.channel,
        )
      ) {
        return false;
      }

      // -----------------------------------------------------------------------
      // Delivery Status
      // -----------------------------------------------------------------------

      if (
        filters.deliveryStatus &&
        !notification.deliveries.some(
          (delivery) => delivery.status === filters.deliveryStatus,
        )
      ) {
        return false;
      }

      // -----------------------------------------------------------------------
      // Reference
      // -----------------------------------------------------------------------

      if (
        filters.referenceType &&
        notification.referenceType !== filters.referenceType
      ) {
        return false;
      }

      if (
        filters.referencePublicId &&
        notification.referencePublicId !== filters.referencePublicId
      ) {
        return false;
      }

      // -----------------------------------------------------------------------
      // Event
      // -----------------------------------------------------------------------

      if (
        filters.eventType &&
        notification.eventType !== filters.eventType
      ) {
        return false;
      }

      if (
        filters.eventPublicId &&
        notification.eventPublicId !== filters.eventPublicId
      ) {
        return false;
      }

      // -----------------------------------------------------------------------
      // Creation Date
      // -----------------------------------------------------------------------

      if (
        !matchesDateRange(
          notification.createdAt,
          filters.createdFrom,
          filters.createdTo,
        )
      ) {
        return false;
      }

      return true;
    });
  }, [notifications, filters]);

  // ===========================================================================
  // Active Filter Count
  // ===========================================================================

  const activeFilterCount = useMemo(() => {
    return Object.values(filters).filter(
      (value) =>
        value !== undefined &&
        value !== null &&
        value !== '',
    ).length;
  }, [filters]);

  // ===========================================================================
  // Return
  // ===========================================================================

  return {
    filters,

    setFilters,
    updateFilters,
    updateFilter,
    resetFilters,

    filteredNotifications,

    totalCount: notifications.length,
    filteredCount: filteredNotifications.length,

    activeFilterCount,
    hasActiveFilters: activeFilterCount > 0,
  };
}
