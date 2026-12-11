
/* -----------------------------------------------------------------------------
 * SisiMove — Admin Notifications Overview Model
 * -----------------------------------------------------------------------------
 *
 * Frontend-derived overview metrics for the Admin Notifications dashboard.
 *
 * Metrics are calculated from retrieved AdminNotification records.
 *
 * No backend overview endpoint is assumed.
 *
 * -------------------------------------------------------------------------- */

import type {
  AdminNotificationDeliveryStatus,
  AdminNotificationPriority,
  AdminNotificationStatus,
  AdminNotificationType,
} from './admin-notifications.enums';

/**
 * Notification counts grouped by lifecycle status.
 */
export type AdminNotificationStatusCounts = Record<
  AdminNotificationStatus,
  number
>;

/**
 * Notification counts grouped by priority.
 */
export type AdminNotificationPriorityCounts = Record<
  AdminNotificationPriority,
  number
>;

/**
 * Notification counts grouped by category.
 */
export type AdminNotificationTypeCounts = Record<
  AdminNotificationType,
  number
>;

/**
 * Delivery counts grouped by delivery lifecycle status.
 */
export type AdminNotificationDeliveryStatusCounts = Record<
  AdminNotificationDeliveryStatus,
  number
>;

/**
 * Notification overview metrics.
 *
 * All values are derived from the notifications retrieved through
 * the existing backend endpoints.
 */
export interface AdminNotificationsOverview {
  // ---------------------------------------------------------------------------
  // Notification Totals
  // ---------------------------------------------------------------------------

  /** Total number of retrieved notifications. */
  totalNotifications: number;

  /** Number of notifications with at least one delivery. */
  notificationsWithDeliveries: number;

  /** Number of notifications without delivery records. */
  notificationsWithoutDeliveries: number;

  // ---------------------------------------------------------------------------
  // Notification Lifecycle
  // ---------------------------------------------------------------------------

  /** Notification counts grouped by lifecycle status. */
  statusCounts: AdminNotificationStatusCounts;

  // ---------------------------------------------------------------------------
  // Notification Classification
  // ---------------------------------------------------------------------------

  /** Notification counts grouped by priority. */
  priorityCounts: AdminNotificationPriorityCounts;

  /** Notification counts grouped by category. */
  typeCounts: AdminNotificationTypeCounts;

  // ---------------------------------------------------------------------------
  // Delivery Overview
  // ---------------------------------------------------------------------------

  /** Total number of delivery records across retrieved notifications. */
  totalDeliveries: number;

  /** Delivery counts grouped by lifecycle status. */
  deliveryStatusCounts: AdminNotificationDeliveryStatusCounts;
}
