
import {
  AdminNotificationDeliveryStatus,
  AdminNotificationPriority,
  AdminNotificationStatus,
  AdminNotificationType,
} from '../models/admin-notifications.enums';

import type { AdminNotification } from '../models/admin-notification.model';

import type {
  AdminNotificationsOverview,
} from '../models/admin-notifications-overview.model';

export class AdminNotificationOverviewMapper {
  static toOverview(
    notifications: readonly AdminNotification[],
  ): AdminNotificationsOverview {
    const overview: AdminNotificationsOverview = {
      totalNotifications: notifications.length,
      notificationsWithDeliveries: 0,
      notificationsWithoutDeliveries: 0,

      statusCounts: {
        [AdminNotificationStatus.PENDING]: 0,
        [AdminNotificationStatus.SENT]: 0,
        [AdminNotificationStatus.READ]: 0,
        [AdminNotificationStatus.FAILED]: 0,
        [AdminNotificationStatus.CANCELLED]: 0,
      },

      priorityCounts: {
        [AdminNotificationPriority.LOW]: 0,
        [AdminNotificationPriority.NORMAL]: 0,
        [AdminNotificationPriority.HIGH]: 0,
        [AdminNotificationPriority.CRITICAL]: 0,
      },

      typeCounts: {
        [AdminNotificationType.JOURNEY]: 0,
        [AdminNotificationType.BOOKING]: 0,
        [AdminNotificationType.PAYMENT]: 0,
        [AdminNotificationType.WALLET]: 0,
        [AdminNotificationType.TRUST]: 0,
        [AdminNotificationType.VERIFICATION]: 0,
        [AdminNotificationType.MESSAGE]: 0,
        [AdminNotificationType.SUPPORT]: 0,
        [AdminNotificationType.SYSTEM]: 0,
      },

      totalDeliveries: 0,

      deliveryStatusCounts: {
        [AdminNotificationDeliveryStatus.PENDING]: 0,
        [AdminNotificationDeliveryStatus.SENT]: 0,
        [AdminNotificationDeliveryStatus.DELIVERED]: 0,
        [AdminNotificationDeliveryStatus.FAILED]: 0,
        [AdminNotificationDeliveryStatus.CANCELLED]: 0,
      },
    };

    for (const notification of notifications) {
      overview.statusCounts[notification.status] += 1;
      overview.priorityCounts[notification.priority] += 1;
      overview.typeCounts[notification.type] += 1;

      if (notification.hasDeliveries) {
        overview.notificationsWithDeliveries += 1;
      } else {
        overview.notificationsWithoutDeliveries += 1;
      }

      for (const delivery of notification.deliveries) {
        overview.totalDeliveries += 1;
        overview.deliveryStatusCounts[delivery.status] += 1;
      }
    }

    return overview;
  }
}

export default AdminNotificationOverviewMapper;
