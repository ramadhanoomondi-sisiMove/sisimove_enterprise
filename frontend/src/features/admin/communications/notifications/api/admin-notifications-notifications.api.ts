
/* -----------------------------------------------------------------------------
 * sisiMove — Admin Notifications API
 * -----------------------------------------------------------------------------
 *
 * Handles Notification aggregate HTTP operations.
 *
 * Responsibilities:
 * - Execute authenticated notification requests.
 * - Map backend responses into frontend models.
 * - Keep HTTP transport separate from feature hooks and components.
 *
 * Notification Delivery operations are handled by their dedicated API adapter.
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

// -----------------------------------------------------------------------------
// API
// -----------------------------------------------------------------------------

export class AdminNotificationsApi {
  // ---------------------------------------------------------------------------
  // Queries
  // ---------------------------------------------------------------------------

  /**
   * GET /notifications
   */
  public async getAll(): Promise<AdminNotification[]> {
    const response =
      await authenticatedApiClient.get<AdminNotificationApiResponse[]>(
        ADMIN_NOTIFICATION_ENDPOINTS.list,
      );

    return AdminNotificationMapper.toModelList(response);
  }

  /**
   * GET /notifications/by-recipient/:recipientPublicId
   */
  public async getByRecipient(
    recipientPublicId: string,
  ): Promise<AdminNotification[]> {
    const response =
      await authenticatedApiClient.get<AdminNotificationApiResponse[]>(
        ADMIN_NOTIFICATION_ENDPOINTS.byRecipient(recipientPublicId),
      );

    return AdminNotificationMapper.toModelList(response);
  }

  /**
   * GET /notifications/by-event/:eventType/:eventPublicId
   */
  public async getByEvent(
    eventType: string,
    eventPublicId: string,
  ): Promise<AdminNotification[]> {
    const response =
      await authenticatedApiClient.get<AdminNotificationApiResponse[]>(
        ADMIN_NOTIFICATION_ENDPOINTS.byEvent(
          eventType,
          eventPublicId,
        ),
      );

    return AdminNotificationMapper.toModelList(response);
  }

  /**
   * GET /notifications/by-reference/:referenceType/:referencePublicId
   */
  public async getByReference(
    referenceType: string,
    referencePublicId: string,
  ): Promise<AdminNotification[]> {
    const response =
      await authenticatedApiClient.get<AdminNotificationApiResponse[]>(
        ADMIN_NOTIFICATION_ENDPOINTS.byReference(
          referenceType,
          referencePublicId,
        ),
      );

    return AdminNotificationMapper.toModelList(response);
  }

  /**
   * GET /notifications/:notificationPublicId
   */
  public async getByPublicId(
    notificationPublicId: string,
  ): Promise<AdminNotification> {
    const response =
      await authenticatedApiClient.get<AdminNotificationApiResponse>(
        ADMIN_NOTIFICATION_ENDPOINTS.detail(notificationPublicId),
      );

    return AdminNotificationMapper.toModel(response);
  }

  // ---------------------------------------------------------------------------
  // Commands
  // ---------------------------------------------------------------------------

  /**
   * POST /notifications
   */
  public async create(
    request: AdminCreateNotificationRequest,
  ): Promise<AdminNotification> {
    const response =
      await authenticatedApiClient.post<AdminNotificationApiResponse>(
        ADMIN_NOTIFICATION_ENDPOINTS.create,
        request,
      );

    return AdminNotificationMapper.toModel(response);
  }

  /**
   * POST /notifications/:notificationPublicId/send
   *
   * Backend action does not require a request DTO.
   */
  public async send(
    notificationPublicId: string,
  ): Promise<AdminNotification> {
    const response =
      await authenticatedApiClient.post<AdminNotificationApiResponse>(
        ADMIN_NOTIFICATION_ENDPOINTS.send(notificationPublicId),
        undefined,
      );

    return AdminNotificationMapper.toModel(response);
  }

  /**
   * POST /notifications/:notificationPublicId/read
   *
   * Backend action does not require a request DTO.
   */
  public async markAsRead(
    notificationPublicId: string,
  ): Promise<AdminNotification> {
    const response =
      await authenticatedApiClient.post<AdminNotificationApiResponse>(
        ADMIN_NOTIFICATION_ENDPOINTS.read(notificationPublicId),
        undefined,
      );

    return AdminNotificationMapper.toModel(response);
  }

  /**
   * POST /notifications/:notificationPublicId/fail
   */
  public async fail(
    notificationPublicId: string,
    request: AdminFailNotificationRequest,
  ): Promise<AdminNotification> {
    const response =
      await authenticatedApiClient.post<AdminNotificationApiResponse>(
        ADMIN_NOTIFICATION_ENDPOINTS.fail(notificationPublicId),
        request,
      );

    return AdminNotificationMapper.toModel(response);
  }

  /**
   * POST /notifications/:notificationPublicId/cancel
   *
   * Backend action does not require a request DTO.
   */
  public async cancel(
    notificationPublicId: string,
  ): Promise<AdminNotification> {
    const response =
      await authenticatedApiClient.post<AdminNotificationApiResponse>(
        ADMIN_NOTIFICATION_ENDPOINTS.cancel(notificationPublicId),
        undefined,
      );

    return AdminNotificationMapper.toModel(response);
  }
}

// -----------------------------------------------------------------------------
// Shared instance
// -----------------------------------------------------------------------------

export const adminNotificationsApi = new AdminNotificationsApi();

export default adminNotificationsApi;
