
/* -----------------------------------------------------------------------------
 * SisiMove — Admin Notification Delivery Model
 * -----------------------------------------------------------------------------
 *
 * Frontend representation of NotificationDeliveryResponse.
 *
 * IMPORTANT:
 * NotificationDelivery is a child entity owned by Notification.
 * It is not an independent aggregate root.
 *
 * -------------------------------------------------------------------------- */

import type {
  AdminNotificationChannel,
  AdminNotificationDeliveryStatus,
} from './admin-notifications.enums';

/**
 * Notification delivery response.
 *
 * Field names and lifecycle state align with the backend
 * NotificationDeliveryResponse.
 */
export interface AdminNotificationDelivery {
  // ---------------------------------------------------------------------------
  // Identity
  // ---------------------------------------------------------------------------

  /** Public identifier of the notification delivery. */
  publicId: string;

  // ---------------------------------------------------------------------------
  // Delivery
  // ---------------------------------------------------------------------------

  /** Channel used for this delivery. */
  channel: AdminNotificationChannel;

  /** Current delivery lifecycle status. */
  status: AdminNotificationDeliveryStatus;

  /** External provider reference, when available. */
  providerReference?: string;

  // ---------------------------------------------------------------------------
  // Delivery Lifecycle
  // ---------------------------------------------------------------------------

  /** Timestamp at which the delivery was sent. */
  sentAt?: string;

  /** Timestamp at which delivery was confirmed. */
  deliveredAt?: string;

  /** Timestamp at which the delivery failed. */
  failedAt?: string;

  /** Timestamp at which the delivery was cancelled. */
  cancelledAt?: string;

  /** Reason associated with a failed delivery. */
  failureReason?: string;

  // ---------------------------------------------------------------------------
  // Audit
  // ---------------------------------------------------------------------------

  /** Timestamp at which the delivery was created. */
  createdAt: string;

  /** Timestamp at which the delivery was last updated. */
  updatedAt: string;
}
