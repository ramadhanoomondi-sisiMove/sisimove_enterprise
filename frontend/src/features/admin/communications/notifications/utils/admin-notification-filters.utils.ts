
import {
  AdminNotification,
  AdminNotificationFilters,
} from '../models';

import {
  toAdminNotificationDate,
} from './admin-notification.utils';

/**
 * Checks whether a notification matches the search term.
 */
export function matchesAdminNotificationSearch(
  notification: AdminNotification,
  search: string | undefined,
): boolean {
  const normalizedSearch = search?.trim().toLowerCase();

  if (!normalizedSearch) {
    return true;
  }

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

  return searchableValues.some((value) =>
    value?.toLowerCase().includes(normalizedSearch),
  );
}

/**
 * Checks whether a notification falls within the selected date range.
 */
export function matchesAdminNotificationDateRange(
  notification: AdminNotification,
  createdFrom?: string,
  createdTo?: string,
): boolean {
  if (!createdFrom && !createdTo) {
    return true;
  }

  const createdAt = toAdminNotificationDate(
    notification.createdAt,
  );

  if (!createdAt) {
    return false;
  }

  if (createdFrom) {
    const fromDate = toAdminNotificationDate(createdFrom);

    if (!fromDate) {
      return false;
    }

    fromDate.setHours(0, 0, 0, 0);

    if (createdAt < fromDate) {
      return false;
    }
  }

  if (createdTo) {
    const toDate = toAdminNotificationDate(createdTo);

    if (!toDate) {
      return false;
    }

    toDate.setHours(23, 59, 59, 999);

    if (createdAt > toDate) {
      return false;
    }
  }

  return true;
}

/**
 * Checks whether a notification has the requested delivery channel.
 */
export function matchesAdminNotificationChannel(
  notification: AdminNotification,
  channel: AdminNotificationFilters['channel'],
): boolean {
  if (!channel) {
    return true;
  }

  return notification.deliveries.some(
    (delivery) => delivery.channel === channel,
  );
}

/**
 * Checks whether a notification has the requested delivery status.
 */
export function matchesAdminNotificationDeliveryStatus(
  notification: AdminNotification,
  deliveryStatus: AdminNotificationFilters['deliveryStatus'],
): boolean {
  if (!deliveryStatus) {
    return true;
  }

  return notification.deliveries.some(
    (delivery) => delivery.status === deliveryStatus,
  );
}

/**
 * Checks whether a notification matches all active filters.
 */
export function matchesAdminNotificationFilters(
  notification: AdminNotification,
  filters: AdminNotificationFilters,
): boolean {
  if (
    !matchesAdminNotificationSearch(
      notification,
      filters.search,
    )
  ) {
    return false;
  }

  if (
    filters.type &&
    notification.type !== filters.type
  ) {
    return false;
  }

  if (
    filters.priority &&
    notification.priority !== filters.priority
  ) {
    return false;
  }

  if (
    filters.status &&
    notification.status !== filters.status
  ) {
    return false;
  }

  if (
    filters.recipientPublicId &&
    notification.recipientPublicId !==
      filters.recipientPublicId
  ) {
    return false;
  }

  if (
    filters.hasDeliveries !== undefined &&
    notification.hasDeliveries !== filters.hasDeliveries
  ) {
    return false;
  }

  if (
    !matchesAdminNotificationChannel(
      notification,
      filters.channel,
    )
  ) {
    return false;
  }

  if (
    !matchesAdminNotificationDeliveryStatus(
      notification,
      filters.deliveryStatus,
    )
  ) {
    return false;
  }

  if (
    filters.referenceType &&
    notification.referenceType !== filters.referenceType
  ) {
    return false;
  }

  if (
    filters.referencePublicId &&
    notification.referencePublicId !==
      filters.referencePublicId
  ) {
    return false;
  }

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

  if (
    !matchesAdminNotificationDateRange(
      notification,
      filters.createdFrom,
      filters.createdTo,
    )
  ) {
    return false;
  }

  return true;
}

/**
 * Filters a notification collection using all active filters.
 */
export function filterAdminNotifications(
  notifications: readonly AdminNotification[],
  filters: AdminNotificationFilters,
): AdminNotification[] {
  return notifications.filter((notification) =>
    matchesAdminNotificationFilters(notification, filters),
  );
}
