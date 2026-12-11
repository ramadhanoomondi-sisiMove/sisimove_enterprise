
/* -----------------------------------------------------------------------------
 * SisiMove — Admin Notification Filters Model
 * -----------------------------------------------------------------------------
 *
 * Frontend-only filtering criteria for the Admin Notifications directory.
 *
 * The backend GET /notifications endpoint currently accepts no filter
 * query parameters. These filters must be applied client-side.
 *
 * -------------------------------------------------------------------------- */

import type {
  AdminNotificationChannel,
  AdminNotificationDeliveryStatus,
  AdminNotificationPriority,
  AdminNotificationStatus,
  AdminNotificationType,
} from './admin-notifications.enums';

/**
 * Notification directory filter criteria.
 *
 * All properties are optional so filters can be applied independently.
 */
export interface AdminNotificationFilters {
  // ---------------------------------------------------------------------------
  // Search
  // ---------------------------------------------------------------------------

  /** Search notification title, body, or public identifier. */
  search?: string;

  // ---------------------------------------------------------------------------
  // Notification Classification
  // ---------------------------------------------------------------------------

  /** Filter by notification category. */
  type?: AdminNotificationType;

  /** Filter by notification priority. */
  priority?: AdminNotificationPriority;

  /** Filter by notification lifecycle status. */
  status?: AdminNotificationStatus;

  // ---------------------------------------------------------------------------
  // Recipient
  // ---------------------------------------------------------------------------

  /** Filter by recipient public identifier. */
  recipientPublicId?: string;

  // ---------------------------------------------------------------------------
  // Delivery
  // ---------------------------------------------------------------------------

  /** Filter notifications containing a delivery on this channel. */
  channel?: AdminNotificationChannel;

  /** Filter notifications containing a delivery with this status. */
  deliveryStatus?: AdminNotificationDeliveryStatus;

  /** Filter by whether the notification has delivery records. */
  hasDeliveries?: boolean;

  // ---------------------------------------------------------------------------
  // Reference
  // ---------------------------------------------------------------------------

  /** Filter by referenced domain resource type. */
  referenceType?: string;

  /** Filter by referenced resource public identifier. */
  referencePublicId?: string;

  // ---------------------------------------------------------------------------
  // Source Event
  // ---------------------------------------------------------------------------

  /** Filter by source event type. */
  eventType?: string;

  /** Filter by source event public identifier. */
  eventPublicId?: string;

  // ---------------------------------------------------------------------------
  // Date Range
  // ---------------------------------------------------------------------------

  /** Include notifications created on or after this date. */
  createdFrom?: string;

  /** Include notifications created on or before this date. */
  createdTo?: string;
}

/**
 * Default notification directory filter state.
 *
 * No filter is active initially.
 */
export const DEFAULT_ADMIN_NOTIFICATION_FILTERS: AdminNotificationFilters = {};

/**
 * Notification filter field names.
 */
export type AdminNotificationFilterKey =
  keyof AdminNotificationFilters;
