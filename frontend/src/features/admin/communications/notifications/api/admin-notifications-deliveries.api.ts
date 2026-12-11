
/* -----------------------------------------------------------------------------
 * sisiMove — Admin Notification Deliveries API
 * -----------------------------------------------------------------------------
 *
 * Handles Notification Delivery child-entity HTTP operations.
 *
 * Important:
 * - A delivery is not an independent aggregate root.
 * - Every delivery operation requires its parent notification public ID.
 * - Delivery lifecycle commands return the updated Notification aggregate.
 *
 * -------------------------------------------------------------------------- */

import {
  authenticatedApiClient,
} from '@/features/authentication/http/authenticated-api-client';

import {
  ADMIN_NOTIFICATION_DELIVERY_ENDPOINTS,
} from './admin-notifications.endpoints';

import {
  AdminNotificationMapper,
  type AdminNotificationApiResponse,
} from '../mappers/admin-notification.mapper';

import {
  AdminNotificationDeliveryMapper,
  type AdminNotificationDeliveryApiResponse,
} from '../mappers/admin-notification-delivery.mapper';

import type {
  AdminNotification,
} from '../models/admin-notification.model';

import type {
  AdminNotificationDelivery,
} from '../models/admin-notification-delivery.model';

import type {
  AdminCreateNotificationDeliveryRequest,
  AdminFailNotificationDeliveryRequest,
  AdminSendNotificationDeliveryRequest,
} from '../models/admin-notification-delivery-operations.model';

// -----------------------------------------------------------------------------
// API
// -----------------------------------------------------------------------------

export class AdminNotificationDeliveriesApi {
  // ---------------------------------------------------------------------------
  // Queries
  // ---------------------------------------------------------------------------

  /**
   * GET /notifications/:notificationPublicId/deliveries
   *
   * Returns the delivery child entities belonging to a notification.
   */
  public async getAll(
    notificationPublicId: string,
  ): Promise<AdminNotificationDelivery[]> {
    const response =
      await authenticatedApiClient.get<
        AdminNotificationDeliveryApiResponse[]
      >(
        ADMIN_NOTIFICATION_DELIVERY_ENDPOINTS.list(
          notificationPublicId,
        ),
      );

    return AdminNotificationDeliveryMapper.toModelList(response);
  }

  // ---------------------------------------------------------------------------
  // Commands
  // ---------------------------------------------------------------------------

  /**
   * POST /notifications/:notificationPublicId/deliveries
   *
   * Creates a delivery and returns the updated Notification aggregate.
   */
  public async create(
    notificationPublicId: string,
    request: AdminCreateNotificationDeliveryRequest,
  ): Promise<AdminNotification> {
    const response =
      await authenticatedApiClient.post<AdminNotificationApiResponse>(
        ADMIN_NOTIFICATION_DELIVERY_ENDPOINTS.create(
          notificationPublicId,
        ),
        request,
      );

    return AdminNotificationMapper.toModel(response);
  }

  /**
   * POST /notifications/:notificationPublicId/deliveries/:deliveryPublicId/send
   *
   * Sends a delivery. Provider reference is optional.
   */
  public async send(
    notificationPublicId: string,
    deliveryPublicId: string,
    request?: AdminSendNotificationDeliveryRequest,
  ): Promise<AdminNotification> {
    const response =
      await authenticatedApiClient.post<AdminNotificationApiResponse>(
        ADMIN_NOTIFICATION_DELIVERY_ENDPOINTS.send(
          notificationPublicId,
          deliveryPublicId,
        ),
        request,
      );

    return AdminNotificationMapper.toModel(response);
  }

  /**
   * POST /notifications/:notificationPublicId/deliveries/:deliveryPublicId/deliver
   *
   * Marks a delivery as delivered.
   * Backend action does not require a request DTO.
   */
  public async markAsDelivered(
    notificationPublicId: string,
    deliveryPublicId: string,
  ): Promise<AdminNotification> {
    const response =
      await authenticatedApiClient.post<AdminNotificationApiResponse>(
        ADMIN_NOTIFICATION_DELIVERY_ENDPOINTS.deliver(
          notificationPublicId,
          deliveryPublicId,
        ),
        undefined,
      );

    return AdminNotificationMapper.toModel(response);
  }

  /**
   * POST /notifications/:notificationPublicId/deliveries/:deliveryPublicId/fail
   */
  public async fail(
    notificationPublicId: string,
    deliveryPublicId: string,
    request: AdminFailNotificationDeliveryRequest,
  ): Promise<AdminNotification> {
    const response =
      await authenticatedApiClient.post<AdminNotificationApiResponse>(
        ADMIN_NOTIFICATION_DELIVERY_ENDPOINTS.fail(
          notificationPublicId,
          deliveryPublicId,
        ),
        request,
      );

    return AdminNotificationMapper.toModel(response);
  }

  /**
   * POST /notifications/:notificationPublicId/deliveries/:deliveryPublicId/cancel
   *
   * Backend action does not require a request DTO.
   */
  public async cancel(
    notificationPublicId: string,
    deliveryPublicId: string,
  ): Promise<AdminNotification> {
    const response =
      await authenticatedApiClient.post<AdminNotificationApiResponse>(
        ADMIN_NOTIFICATION_DELIVERY_ENDPOINTS.cancel(
          notificationPublicId,
          deliveryPublicId,
        ),
        undefined,
      );

    return AdminNotificationMapper.toModel(response);
  }
}

// -----------------------------------------------------------------------------
// Shared instance
// -----------------------------------------------------------------------------

export const adminNotificationDeliveriesApi =
  new AdminNotificationDeliveriesApi();

export default adminNotificationDeliveriesApi;
