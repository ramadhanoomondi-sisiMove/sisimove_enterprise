
import {
  AdminNotificationChannel,
  AdminNotificationDeliveryStatus,
  AdminNotificationPriority,
  AdminNotificationStatus,
  AdminNotificationType,
} from '../models';

/**
 * Converts enum values into readable labels.
 */
export function formatAdminNotificationEnumLabel(
  value: string | null | undefined,
): string {
  if (!value) {
    return 'Unknown';
  }

  return value
    .toLowerCase()
    .split('_')
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(' ');
}

export function getAdminNotificationTypeLabel(
  type: AdminNotificationType,
): string {
  return formatAdminNotificationEnumLabel(type);
}

export function getAdminNotificationPriorityLabel(
  priority: AdminNotificationPriority,
): string {
  return formatAdminNotificationEnumLabel(priority);
}

export function getAdminNotificationStatusLabel(
  status: AdminNotificationStatus,
): string {
  return formatAdminNotificationEnumLabel(status);
}

export function getAdminNotificationChannelLabel(
  channel: AdminNotificationChannel,
): string {
  return formatAdminNotificationEnumLabel(channel);
}

export function getAdminNotificationDeliveryStatusLabel(
  status: AdminNotificationDeliveryStatus,
): string {
  return formatAdminNotificationEnumLabel(status);
}

/**
 * Converts a supported date value into a valid Date.
 *
 * Returns null for missing or invalid values.
 */
export function toAdminNotificationDate(
  value: string | Date | null | undefined,
): Date | null {
  if (value === null || value === undefined || value === '') {
    return null;
  }

  const date = value instanceof Date
    ? value
    : new Date(value);

  if (Number.isNaN(date.getTime())) {
    return null;
  }

  return date;
}

/**
 * Checks whether a date value is valid.
 */
export function isValidAdminNotificationDate(
  value: string | Date | null | undefined,
): boolean {
  return toAdminNotificationDate(value) !== null;
}

/**
 * Formats a date for notification displays.
 */
export function formatAdminNotificationDate(
  value: string | Date | null | undefined,
  options?: Intl.DateTimeFormatOptions,
): string {
  const date = toAdminNotificationDate(value);

  if (!date) {
    return '—';
  }

  return new Intl.DateTimeFormat(undefined, {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    ...options,
  }).format(date);
}

/**
 * Formats a date and time for notification displays.
 */
export function formatAdminNotificationDateTime(
  value: string | Date | null | undefined,
): string {
  return formatAdminNotificationDate(value, {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}

/**
 * Returns a safe notification delivery count.
 */
export function getAdminNotificationDeliveryCount(
  deliveryCount: number | null | undefined,
): number {
  if (
    typeof deliveryCount !== 'number' ||
    !Number.isFinite(deliveryCount)
  ) {
    return 0;
  }

  return Math.max(0, deliveryCount);
}
