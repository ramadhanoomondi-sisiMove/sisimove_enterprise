
// -----------------------------------------------------------------------------
// SisiMove — Admin Notifications API Endpoints
// -----------------------------------------------------------------------------
//
// Centralized endpoint definitions for:
// - Administrative notification management
// - Notification deliveries
// - Notification preferences
//
// Important:
// - GET /notifications is reserved for the authenticated user's inbox.
// - GET /notifications/all retrieves notifications for administration.
// - Delivery endpoints are always nested under their parent notification.
//
// -----------------------------------------------------------------------------

const NOTIFICATIONS_BASE = '/notifications';

const NOTIFICATION_PREFERENCES_BASE = '/notification-preferences';

// -----------------------------------------------------------------------------
// Administrative Notifications
// -----------------------------------------------------------------------------

export const ADMIN_NOTIFICATION_ENDPOINTS = {
  /**
   * GET /notifications/all
   *
   * Retrieves all notifications for administrative purposes.
   */
  list: `${NOTIFICATIONS_BASE}/all`,

  /**
   * GET /notifications/by-recipient/:recipientPublicId
   */
  byRecipient: (recipientPublicId: string) =>
    `${NOTIFICATIONS_BASE}/by-recipient/${encodeURIComponent(recipientPublicId)}`,

  /**
   * GET /notifications/by-event/:eventType/:eventPublicId
   */
  byEvent: (eventType: string, eventPublicId: string) =>
    `${NOTIFICATIONS_BASE}/by-event/${encodeURIComponent(eventType)}/${encodeURIComponent(eventPublicId)}`,

  /**
   * GET /notifications/by-reference/:referenceType/:referencePublicId
   */
  byReference: (referenceType: string, referencePublicId: string) =>
    `${NOTIFICATIONS_BASE}/by-reference/${encodeURIComponent(referenceType)}/${encodeURIComponent(referencePublicId)}`,

  /**
   * GET /notifications/:notificationPublicId
   */
  detail: (notificationPublicId: string) =>
    `${NOTIFICATIONS_BASE}/${encodeURIComponent(notificationPublicId)}`,

  /**
   * POST /notifications
   */
  create: NOTIFICATIONS_BASE,

  /**
   * POST /notifications/:notificationPublicId/send
   */
  send: (notificationPublicId: string) =>
    `${NOTIFICATIONS_BASE}/${encodeURIComponent(notificationPublicId)}/send`,

  /**
   * POST /notifications/:notificationPublicId/read
   */
  read: (notificationPublicId: string) =>
    `${NOTIFICATIONS_BASE}/${encodeURIComponent(notificationPublicId)}/read`,

  /**
   * POST /notifications/:notificationPublicId/fail
   */
  fail: (notificationPublicId: string) =>
    `${NOTIFICATIONS_BASE}/${encodeURIComponent(notificationPublicId)}/fail`,

  /**
   * POST /notifications/:notificationPublicId/cancel
   */
  cancel: (notificationPublicId: string) =>
    `${NOTIFICATIONS_BASE}/${encodeURIComponent(notificationPublicId)}/cancel`,
} as const;

// -----------------------------------------------------------------------------
// Notification Deliveries
// -----------------------------------------------------------------------------

export const ADMIN_NOTIFICATION_DELIVERY_ENDPOINTS = {
  /**
   * GET /notifications/:notificationPublicId/deliveries
   */
  list: (notificationPublicId: string) =>
    `${NOTIFICATIONS_BASE}/${encodeURIComponent(notificationPublicId)}/deliveries`,

  /**
   * POST /notifications/:notificationPublicId/deliveries
   */
  create: (notificationPublicId: string) =>
    `${NOTIFICATIONS_BASE}/${encodeURIComponent(notificationPublicId)}/deliveries`,

  /**
   * POST /notifications/:notificationPublicId/deliveries/:deliveryPublicId/send
   */
  send: (notificationPublicId: string, deliveryPublicId: string) =>
    `${NOTIFICATIONS_BASE}/${encodeURIComponent(notificationPublicId)}/deliveries/${encodeURIComponent(deliveryPublicId)}/send`,

  /**
   * POST /notifications/:notificationPublicId/deliveries/:deliveryPublicId/deliver
   */
  deliver: (notificationPublicId: string, deliveryPublicId: string) =>
    `${NOTIFICATIONS_BASE}/${encodeURIComponent(notificationPublicId)}/deliveries/${encodeURIComponent(deliveryPublicId)}/deliver`,

  /**
   * POST /notifications/:notificationPublicId/deliveries/:deliveryPublicId/fail
   */
  fail: (notificationPublicId: string, deliveryPublicId: string) =>
    `${NOTIFICATIONS_BASE}/${encodeURIComponent(notificationPublicId)}/deliveries/${encodeURIComponent(deliveryPublicId)}/fail`,

  /**
   * POST /notifications/:notificationPublicId/deliveries/:deliveryPublicId/cancel
   */
  cancel: (notificationPublicId: string, deliveryPublicId: string) =>
    `${NOTIFICATIONS_BASE}/${encodeURIComponent(notificationPublicId)}/deliveries/${encodeURIComponent(deliveryPublicId)}/cancel`,
} as const;

// -----------------------------------------------------------------------------
// Notification Preferences
// -----------------------------------------------------------------------------

export const ADMIN_NOTIFICATION_PREFERENCE_ENDPOINTS = {
  /**
   * GET /notification-preferences
   */
  list: NOTIFICATION_PREFERENCES_BASE,

  /**
   * GET /notification-preferences/by-member/:memberPublicId
   */
  byMember: (memberPublicId: string) =>
    `${NOTIFICATION_PREFERENCES_BASE}/by-member/${encodeURIComponent(memberPublicId)}`,

  /**
   * GET /notification-preferences/:preferencePublicId
   */
  detail: (preferencePublicId: string) =>
    `${NOTIFICATION_PREFERENCES_BASE}/${encodeURIComponent(preferencePublicId)}`,

  /**
   * POST /notification-preferences
   */
  create: NOTIFICATION_PREFERENCES_BASE,

  /**
   * PATCH /notification-preferences/:preferencePublicId
   */
  update: (preferencePublicId: string) =>
    `${NOTIFICATION_PREFERENCES_BASE}/${encodeURIComponent(preferencePublicId)}`,
} as const;
