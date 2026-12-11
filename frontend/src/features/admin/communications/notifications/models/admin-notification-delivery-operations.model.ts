
/* -----------------------------------------------------------------------------
 * SisiMove — Admin Notification Delivery Operations Models
 * -----------------------------------------------------------------------------
 *
 * Request models for Notification Delivery child-entity operations.
 *
 * Aligned with the backend Notification HTTP Controller.
 *
 * IMPORTANT:
 * Notification Delivery is a child entity of Notification.
 * Every delivery operation is scoped by notificationPublicId.
 *
 * -------------------------------------------------------------------------- */

import type {
  AdminNotificationChannel,
} from './admin-notifications.enums';

// =============================================================================
// Create Notification Delivery
// =============================================================================

/**
 * Request payload for adding a delivery to a notification.
 */
export interface AdminCreateNotificationDeliveryRequest {
  /** Channel used for this delivery. */
  channel: AdminNotificationChannel;
}

// =============================================================================
// Send Notification Delivery
// =============================================================================

/**
 * Request payload for marking a delivery as sent.
 *
 * The provider reference is optional.
 */
export interface AdminSendNotificationDeliveryRequest {
  /** External delivery provider reference, when available. */
  providerReference?: string;
}

// =============================================================================
// Fail Notification Delivery
// =============================================================================

/**
 * Request payload for marking a delivery as failed.
 */
export interface AdminFailNotificationDeliveryRequest {
  /** Reason why the delivery failed. */
  failureReason: string;
}

// =============================================================================
// Bodyless Delivery Operations
// =============================================================================

/**
 * Deliver and cancel operations do not require caller-supplied request bodies.
 *
 * The notification and delivery public identifiers are supplied through
 * the nested URL.
 */
export type AdminNotificationDeliveryBodylessOperation =
  | 'deliver'
  | 'cancel';
