
/* -----------------------------------------------------------------------------
 * sisiMove — Admin Notifications API
 * -----------------------------------------------------------------------------
 *
 * Handles Notification aggregate HTTP operations for the administration
 * feature.
 *
 * Responsibilities:
 * - Retrieve administrative notification collections.
 * - Retrieve notifications by recipient, source event, and reference.
 * - Retrieve a notification by its public identifier.
 * - Create notifications.
 * - Execute notification lifecycle commands.
 * - Map backend responses into frontend notification models.
 *
 * Aggregate boundary:
 *
 * NotificationAggregate
 * ├── NotificationEntity
 * └── NotificationDeliveryEntity[]
 *
 * Notification deliveries are managed through their dedicated API adapter.
 *
 * -------------------------------------------------------------------------- */

import {
  authenticatedApiClient,
} from '@/features/authentication/http/authenticated-api-client';

import {
  ADMIN_NOTIFICATION_ENDPOINTS,
} from './admin-notifications.endpoints';

import {
  AdminNotificationMapper,
  type AdminNotificationApiResponse,
} from '../mappers/admin-notification.mapper';

import type {
  AdminNotification,
} from '../models/admin-notification.model';

import type {
  AdminCreateNotificationRequest,
  AdminFailNotificationRequest,
} from '../models/admin-notification-operations.model';

// =============================================================================
// API
// =============================================================================

export class AdminNotificationsApi {
  // ===========================================================================
  // Queries
  // ===========================================================================

  /**
   * GET /notifications/all
   *
   * Retrieves all notifications available to the administrative interface.
   */
  public async getAll(): Promise<AdminNotification[]> {
    const response =
      await authenticatedApiClient.get<
        AdminNotificationApiResponse[]
      >(
        ADMIN_NOTIFICATION_ENDPOINTS.list,
      );

    return AdminNotificationMapper.toModelList(response);
  }

  /**
   * GET /notifications/by-recipient/:recipientPublicId
   *
   * Retrieves notifications belonging to a specific recipient.
   */
  public async getByRecipient(
    recipientPublicId: string,
  ): Promise<AdminNotification[]> {
    const response =
      await authenticatedApiClient.get<
        AdminNotificationApiResponse[]
      >(
        ADMIN_NOTIFICATION_ENDPOINTS.byRecipient(
          recipientPublicId,
        ),
      );

    return AdminNotificationMapper.toModelList(response);
  }

  /**
   * GET /notifications/by-event/:eventType/:eventPublicId
   *
   * Retrieves notifications associated with a source domain event.
   */
  public async getByEvent(
    eventType: string,
    eventPublicId: string,
  ): Promise<AdminNotification[]> {
    const response =
      await authenticatedApiClient.get<
        AdminNotificationApiResponse[]
      >(
        ADMIN_NOTIFICATION_ENDPOINTS.byEvent(
          eventType,
          eventPublicId,
        ),
      );

    return AdminNotificationMapper.toModelList(response);
  }

  /**
   * GET /notifications/by-reference/:referenceType/:referencePublicId
   *
   * Retrieves notifications associated with a referenced domain resource.
   */
  public async getByReference(
    referenceType: string,
    referencePublicId: string,
  ): Promise<AdminNotification[]> {
    const response =
      await authenticatedApiClient.get<
        AdminNotificationApiResponse[]
      >(
        ADMIN_NOTIFICATION_ENDPOINTS.byReference(
          referenceType,
          referencePublicId,
        ),
      );

    return AdminNotificationMapper.toModelList(response);
  }

  /**
   * GET /notifications/:notificationPublicId
   *
   * Retrieves one Notification aggregate by its public identifier.
   */
  public async getByPublicId(
    notificationPublicId: string,
  ): Promise<AdminNotification> {
    const response =
      await authenticatedApiClient.get<
        AdminNotificationApiResponse
      >(
        ADMIN_NOTIFICATION_ENDPOINTS.detail(
          notificationPublicId,
        ),
      );

    return AdminNotificationMapper.toModel(response);
  }

  // ===========================================================================
  // Commands
  // ===========================================================================

  /**
   * POST /notifications
   *
   * Creates a Notification aggregate.
   *
   * The backend owns the initial notification lifecycle state.
   */
  public async create(
    request: AdminCreateNotificationRequest,
  ): Promise<AdminNotification> {
    const response =
      await authenticatedApiClient.post<
        AdminNotificationApiResponse
      >(
        ADMIN_NOTIFICATION_ENDPOINTS.create,
        request,
      );

    return AdminNotificationMapper.toModel(response);
  }

  /**
   * POST /notifications/:notificationPublicId/send
   *
   * Executes the notification send lifecycle operation.
   *
   * The backend operation does not require a request DTO.
   */
  public async send(
    notificationPublicId: string,
  ): Promise<AdminNotification> {
    const response =
      await authenticatedApiClient.post<
        AdminNotificationApiResponse
      >(
        ADMIN_NOTIFICATION_ENDPOINTS.send(
          notificationPublicId,
        ),
        undefined,
      );

    return AdminNotificationMapper.toModel(response);
  }

  /**
   * POST /notifications/:notificationPublicId/read
   *
   * Marks a notification as read.
   *
   * The backend operation does not require a request DTO.
   */
  public async markAsRead(
    notificationPublicId: string,
  ): Promise<AdminNotification> {
    const response =
      await authenticatedApiClient.post<
        AdminNotificationApiResponse
      >(
        ADMIN_NOTIFICATION_ENDPOINTS.read(
          notificationPublicId,
        ),
        undefined,
      );

    return AdminNotificationMapper.toModel(response);
  }

  /**
   * POST /notifications/:notificationPublicId/fail
   *
   * Marks a notification as failed.
   */
  public async fail(
    notificationPublicId: string,
    request: AdminFailNotificationRequest,
  ): Promise<AdminNotification> {
    const response =
      await authenticatedApiClient.post<
        AdminNotificationApiResponse
      >(
        ADMIN_NOTIFICATION_ENDPOINTS.fail(
          notificationPublicId,
        ),
        request,
      );

    return AdminNotificationMapper.toModel(response);
  }

  /**
   * POST /notifications/:notificationPublicId/cancel
   *
   * Cancels a notification.
   *
   * The backend operation does not require a request DTO.
   */
  public async cancel(
    notificationPublicId: string,
  ): Promise<AdminNotification> {
    const response =
      await authenticatedApiClient.post<
        AdminNotificationApiResponse
      >(
        ADMIN_NOTIFICATION_ENDPOINTS.cancel(
          notificationPublicId,
        ),
        undefined,
      );

    return AdminNotificationMapper.toModel(response);
  }
}

// =============================================================================
// Shared Instance
// =============================================================================

export const adminNotificationsApi =
  new AdminNotificationsApi();

// =============================================================================
// Default Export
// =============================================================================

export default adminNotificationsApi;
