
/* -----------------------------------------------------------------------------
 * SisiMove — Admin Notification Model
 * -----------------------------------------------------------------------------
 *
 * Frontend model aligned with the backend NotificationResponseMapper.
 *
 * NotificationDelivery remains a child entity of Notification.
 * Its model is maintained separately and imported here.
 *
 * -------------------------------------------------------------------------- */

import type {
  AdminNotificationPriority,
  AdminNotificationStatus,
  AdminNotificationType,
} from './admin-notifications.enums';

import type {
  AdminNotificationDelivery,
} from './admin-notification-delivery.model';

/**
 * Notification response.
 *
 * Represents the public Notification aggregate response.
 */
export interface AdminNotification {
  // ---------------------------------------------------------------------------
  // Identity
  // ---------------------------------------------------------------------------

  /** Public identifier of the notification. */
  publicId: string;

  /** Public identifier of the notification recipient. */
  recipientPublicId: string;

  // ---------------------------------------------------------------------------
  // Notification
  // ---------------------------------------------------------------------------

  /** Notification category. */
  type: AdminNotificationType;

  /** Notification priority. */
  priority: AdminNotificationPriority;

  /** Notification lifecycle status. */
  status: AdminNotificationStatus;

  /** Notification title. */
  title: string;

  /** Notification body. */
  body: string;

  // ---------------------------------------------------------------------------
  // Reference Metadata
  // ---------------------------------------------------------------------------

  /** Referenced domain object type, when present. */
  referenceType?: string;

  /** Referenced domain object's public identifier, when present. */
  referencePublicId?: string;

  // ---------------------------------------------------------------------------
  // Source Event Metadata
  // ---------------------------------------------------------------------------

  /** Source event type, when present. */
  eventType?: string;

  /** Source event public identifier, when present. */
  eventPublicId?: string;

  // ---------------------------------------------------------------------------
  // Notification Lifecycle
  // ---------------------------------------------------------------------------

  /** Timestamp at which the notification was sent. */
  sentAt?: string;

  /** Timestamp at which the notification was read. */
  readAt?: string;

  /** Timestamp at which the notification failed. */
  failedAt?: string;

  /** Timestamp at which the notification was cancelled. */
  cancelledAt?: string;

  /** Failure reason, when applicable. */
  failureReason?: string;

  // ---------------------------------------------------------------------------
  // Delivery State
  // ---------------------------------------------------------------------------

  /** Number of delivery records owned by this notification. */
  deliveryCount: number;

  /** Indicates whether this notification has delivery records. */
  hasDeliveries: boolean;

  /** Delivery records owned by this notification. */
  deliveries: AdminNotificationDelivery[];

  // ---------------------------------------------------------------------------
  // Audit
  // ---------------------------------------------------------------------------

  /** Creation timestamp. */
  createdAt: string;

  /** Last update timestamp. */
  updatedAt: string;
}
