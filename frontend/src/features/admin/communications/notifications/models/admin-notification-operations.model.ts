
/* -----------------------------------------------------------------------------
 * SisiMove — Admin Notification Operations Models
 * -----------------------------------------------------------------------------
 *
 * Request models for Notification aggregate operations.
 *
 * Aligned with the backend Notification HTTP Controller.
 *
 * -------------------------------------------------------------------------- */

import type {
  AdminNotificationPriority,
  AdminNotificationType,
} from './admin-notifications.enums';

// =============================================================================
// Create Notification
// =============================================================================

/**
 * Request payload for creating a notification.
 *
 * The notification is created in the PENDING state by the backend.
 */
export interface AdminCreateNotificationRequest {
  /** Public identifier of the notification recipient. */
  recipientPublicId: string;

  /** Notification category. */
  type: AdminNotificationType;

  /** Notification priority. */
  priority: AdminNotificationPriority;

  /** Notification title. */
  title: string;

  /** Notification body. */
  body: string;

  /** Referenced domain resource type, when supplied. */
  referenceType?: string;

  /** Referenced domain resource public identifier, when supplied. */
  referencePublicId?: string;

  /** Source event type, when supplied. */
  eventType?: string;

  /** Source event public identifier, when supplied. */
  eventPublicId?: string;
}

// =============================================================================
// Fail Notification
// =============================================================================

/**
 * Request payload for marking a notification as failed.
 */
export interface AdminFailNotificationRequest {
  /** Reason why the notification failed. */
  failureReason: string;
}

// =============================================================================
// Bodyless Notification Operations
// =============================================================================

/**
 * Send, read, and cancel notification operations do not require
 * caller-supplied request payloads.
 *
 * Their notification public identifier is supplied through the URL.
 */
export type AdminNotificationBodylessOperation =
  | 'send'
  | 'read'
  | 'cancel';
