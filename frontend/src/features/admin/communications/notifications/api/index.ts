
/* -----------------------------------------------------------------------------
 * sisiMove — Admin Notifications API Exports
 * -----------------------------------------------------------------------------
 *
 * Central exports for the Admin Notifications API layer.
 *
 * -------------------------------------------------------------------------- */

// -----------------------------------------------------------------------------
// API Facade
// -----------------------------------------------------------------------------

export {
  AdminNotificationsApiFacade,
  adminNotificationsApiFacade,
} from './admin-notifications.api';

// -----------------------------------------------------------------------------
// Notifications API
// -----------------------------------------------------------------------------

export {
  AdminNotificationsApi,
  adminNotificationsApi,
} from './admin-notifications-notifications.api';

// -----------------------------------------------------------------------------
// Notification Deliveries API
// -----------------------------------------------------------------------------

export {
  AdminNotificationDeliveriesApi,
  adminNotificationDeliveriesApi,
} from './admin-notifications-deliveries.api';

// -----------------------------------------------------------------------------
// Notification Preferences API
// -----------------------------------------------------------------------------

export {
  AdminNotificationPreferencesApi,
  adminNotificationPreferencesApi,
} from './admin-notifications-preferences.api';

// -----------------------------------------------------------------------------
// Endpoint Definitions
// -----------------------------------------------------------------------------

export {
  ADMIN_NOTIFICATION_ENDPOINTS,
  ADMIN_NOTIFICATION_DELIVERY_ENDPOINTS,
  ADMIN_NOTIFICATION_PREFERENCE_ENDPOINTS,
} from './admin-notifications.endpoints';
