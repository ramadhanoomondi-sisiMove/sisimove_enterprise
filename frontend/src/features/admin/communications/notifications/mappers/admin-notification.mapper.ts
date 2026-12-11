
/* -----------------------------------------------------------------------------
 * SisiMove — Admin Notification Mapper
 * -----------------------------------------------------------------------------
 *
 * Maps backend NotificationResponse objects into frontend
 * AdminNotification models.
 *
 * NotificationDelivery mapping is delegated to
 * AdminNotificationDeliveryMapper.
 *
 * -------------------------------------------------------------------------- */

import type {
  AdminNotification,
} from '../models/admin-notification.model';


import {
  AdminNotificationDeliveryMapper,
  type AdminNotificationDeliveryApiResponse,
} from './admin-notification-delivery.mapper';

// =============================================================================
// API Response Types
// =============================================================================

/**
 * Date values returned by the backend mapper.
 *
 * They are Date instances before HTTP serialization and ISO strings
 * after JSON serialization.
 */
export type AdminNotificationDateValue = Date | string;

/**
 * Backend NotificationResponse representation.
 */
export interface AdminNotificationApiResponse
  extends Omit<
    AdminNotification,
    | 'sentAt'
    | 'readAt'
    | 'failedAt'
    | 'cancelledAt'
    | 'createdAt'
    | 'updatedAt'
    | 'deliveries'
  > {
  sentAt?: AdminNotificationDateValue;
  readAt?: AdminNotificationDateValue;
  failedAt?: AdminNotificationDateValue;
  cancelledAt?: AdminNotificationDateValue;
  createdAt: AdminNotificationDateValue;
  updatedAt: AdminNotificationDateValue;
  deliveries: AdminNotificationDeliveryApiResponse[];
}

// =============================================================================
// Mapper
// =============================================================================

export class AdminNotificationMapper {
  // ===========================================================================
  // API Response -> Frontend Model
  // ===========================================================================

  /**
   * Maps a backend notification response into the frontend model.
   */
  public static toModel(
    response: AdminNotificationApiResponse,
  ): AdminNotification {
    if (response === undefined || response === null) {
      throw new Error('Notification response is required.');
    }

    return {
      // -----------------------------------------------------------------------
      // Identity
      // -----------------------------------------------------------------------

      publicId: response.publicId,
      recipientPublicId: response.recipientPublicId,

      // -----------------------------------------------------------------------
      // Notification
      // -----------------------------------------------------------------------

      type: response.type,
      priority: response.priority,
      status: response.status,
      title: response.title,
      body: response.body,

      // -----------------------------------------------------------------------
      // Reference Metadata
      // -----------------------------------------------------------------------

      referenceType: response.referenceType,
      referencePublicId: response.referencePublicId,

      // -----------------------------------------------------------------------
      // Source Event Metadata
      // -----------------------------------------------------------------------

      eventType: response.eventType,
      eventPublicId: response.eventPublicId,

      // -----------------------------------------------------------------------
      // Notification Lifecycle
      // -----------------------------------------------------------------------

      sentAt: this.mapOptionalDate(response.sentAt),
      readAt: this.mapOptionalDate(response.readAt),
      failedAt: this.mapOptionalDate(response.failedAt),
      cancelledAt: this.mapOptionalDate(response.cancelledAt),
      failureReason: response.failureReason,

      // -----------------------------------------------------------------------
      // Delivery State
      // -----------------------------------------------------------------------

      deliveryCount: response.deliveryCount,
      hasDeliveries: response.hasDeliveries,

      deliveries: response.deliveries.map((delivery) =>
        AdminNotificationDeliveryMapper.toModel(delivery),
      ),

      // -----------------------------------------------------------------------
      // Audit
      // -----------------------------------------------------------------------

      createdAt: this.mapDate(response.createdAt),
      updatedAt: this.mapDate(response.updatedAt),
    };
  }

  // ===========================================================================
  // Collection Mapping
  // ===========================================================================

  /**
   * Maps a collection of backend notification responses.
   */
  public static toModelList(
    responses: readonly AdminNotificationApiResponse[],
  ): AdminNotification[] {
    return responses.map((response) => this.toModel(response));
  }

  // ===========================================================================
  // Date Mapping
  // ===========================================================================

  /**
   * Converts a required backend date into an ISO string.
   */
  private static mapDate(value: AdminNotificationDateValue): string {
    if (value instanceof Date) {
      return value.toISOString();
    }

    return value;
  }

  /**
   * Converts an optional backend date into an optional ISO string.
   */
  private static mapOptionalDate(
    value: AdminNotificationDateValue | undefined,
  ): string | undefined {
    if (value === undefined) {
      return undefined;
    }

    return this.mapDate(value);
  }
}

// =============================================================================
// Default Export
// =============================================================================

export default AdminNotificationMapper;
