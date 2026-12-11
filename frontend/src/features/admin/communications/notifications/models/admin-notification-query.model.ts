
/* -----------------------------------------------------------------------------
 * SisiMove — Admin Notification Query Models
 * -----------------------------------------------------------------------------
 *
 * Query parameter models aligned with the backend Notification and
 * Notification Delivery HTTP Controller.
 *
 * No unsupported pagination, sorting, or filter parameters are introduced.
 *
 * -------------------------------------------------------------------------- */

// =============================================================================
// Notification Queries
// =============================================================================

/**
 * GET /notifications
 *
 * The backend list endpoint currently accepts no query parameters.
 */
export type AdminNotificationsQuery = Record<string, never>;

/**
 * GET /notifications/by-recipient/:recipientPublicId
 */
export interface AdminNotificationsByRecipientQuery {
  recipientPublicId: string;
}

/**
 * GET /notifications/by-event/:eventType/:eventPublicId
 */
export interface AdminNotificationsByEventQuery {
  eventType: string;
  eventPublicId: string;
}

/**
 * GET /notifications/by-reference/:referenceType/:referencePublicId
 */
export interface AdminNotificationsByReferenceQuery {
  referenceType: string;
  referencePublicId: string;
}

/**
 * GET /notifications/:notificationPublicId
 */
export interface AdminNotificationQuery {
  notificationPublicId: string;
}

// =============================================================================
// Notification Delivery Queries
// =============================================================================

/**
 * GET /notifications/:notificationPublicId/deliveries
 *
 * Delivery retrieval is scoped to its parent notification.
 */
export interface AdminNotificationDeliveriesQuery {
  notificationPublicId: string;
}

// =============================================================================
// Notification Preference Queries
// =============================================================================

/**
 * GET /notification-preferences/by-member/:memberPublicId
 */
export interface AdminNotificationPreferenceByMemberQuery {
  memberPublicId: string;
}

/**
 * GET /notification-preferences/:preferencePublicId
 */
export interface AdminNotificationPreferenceQuery {
  preferencePublicId: string;
}
