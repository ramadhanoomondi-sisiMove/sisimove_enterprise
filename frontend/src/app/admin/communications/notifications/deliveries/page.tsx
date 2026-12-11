
/* -----------------------------------------------------------------------------
 * sisiMove — Admin Notification Deliveries Page
 * -----------------------------------------------------------------------------
 *
 * Responsibilities:
 *
 * - Render the notification delivery directory.
 * - Keep route composition separate from directory implementation.
 *
 * -------------------------------------------------------------------------- */

import {
  NotificationDeliveryDirectory,
} from '@/components/admin/communications/notifications/deliveries/directory/NotificationDeliveryDirectory';

// =============================================================================
// Page
// =============================================================================

export default function NotificationDeliveriesPage() {
  return (
    <NotificationDeliveryDirectory />
  );
}
