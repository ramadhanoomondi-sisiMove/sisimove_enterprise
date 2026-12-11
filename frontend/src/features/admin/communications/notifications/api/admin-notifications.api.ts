
/* -----------------------------------------------------------------------------
 * sisiMove — Admin Notifications API Facade
 * -----------------------------------------------------------------------------
 *
 * Central entry point for the Admin Notifications feature API.
 *
 * API domains:
 * - Notifications
 * - Notification Deliveries
 * - Notification Preferences
 *
 * Each domain retains its own dedicated API adapter.
 *
 * -------------------------------------------------------------------------- */

import {
  adminNotificationsApi,
  AdminNotificationsApi,
} from './admin-notifications-notifications.api';

import {
  adminNotificationDeliveriesApi,
  AdminNotificationDeliveriesApi,
} from './admin-notifications-deliveries.api';

import {
  adminNotificationPreferencesApi,
  AdminNotificationPreferencesApi,
} from './admin-notifications-preferences.api';

// -----------------------------------------------------------------------------
// API Facade
// -----------------------------------------------------------------------------

export class AdminNotificationsApiFacade {
  public readonly notifications = adminNotificationsApi;

  public readonly deliveries = adminNotificationDeliveriesApi;

  public readonly preferences = adminNotificationPreferencesApi;
}

// -----------------------------------------------------------------------------
// Shared Instance
// -----------------------------------------------------------------------------

export const adminNotificationsApiFacade =
  new AdminNotificationsApiFacade();

// -----------------------------------------------------------------------------
// Adapter Exports
// -----------------------------------------------------------------------------

export {
  adminNotificationsApi,
  AdminNotificationsApi,
  adminNotificationDeliveriesApi,
  AdminNotificationDeliveriesApi,
  adminNotificationPreferencesApi,
  AdminNotificationPreferencesApi,
};

// -----------------------------------------------------------------------------
// Default Export
// -----------------------------------------------------------------------------

export default adminNotificationsApiFacade;
