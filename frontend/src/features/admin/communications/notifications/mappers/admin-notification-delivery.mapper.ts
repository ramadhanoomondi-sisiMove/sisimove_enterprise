
/* -----------------------------------------------------------------------------
 * SisiMove — Admin Notification Delivery Mapper
 * -----------------------------------------------------------------------------
 *
 * Maps backend NotificationDeliveryResponse objects into frontend
 * AdminNotificationDelivery models.
 *
 * NotificationDelivery remains a child entity of Notification.
 *
 * -------------------------------------------------------------------------- */

import type {
  AdminNotificationDelivery,
} from '../models/admin-notification-delivery.model';

import type {
  AdminNotificationChannel,
  AdminNotificationDeliveryStatus,
} from '../models/admin-notifications.enums';

// =============================================================================
// API Response Types
// =============================================================================

/**
 * Date values returned by the backend mapper.
 *
 * They become ISO strings after HTTP JSON serialization.
 */
export type AdminNotificationDeliveryDateValue = Date | string;

/**
 * Backend NotificationDeliveryResponse representation.
 */
export interface AdminNotificationDeliveryApiResponse {
  /** Public identifier of the delivery. */
  publicId: string;

  /** Delivery channel. */
  channel: AdminNotificationChannel;

  /** Current delivery lifecycle status. */
  status: AdminNotificationDeliveryStatus;

  /** External provider reference, when assigned. */
  providerReference?: string;

  /** Timestamp at which the delivery was sent. */
  sentAt?: AdminNotificationDeliveryDateValue;

  /** Timestamp at which delivery was confirmed. */
  deliveredAt?: AdminNotificationDeliveryDateValue;

  /** Timestamp at which the delivery failed. */
  failedAt?: AdminNotificationDeliveryDateValue;

  /** Timestamp at which the delivery was cancelled. */
  cancelledAt?: AdminNotificationDeliveryDateValue;

  /** Reason associated with a failed delivery. */
  failureReason?: string;

  /** Creation timestamp. */
  createdAt: AdminNotificationDeliveryDateValue;

  /** Last update timestamp. */
  updatedAt: AdminNotificationDeliveryDateValue;
}

// =============================================================================
// Mapper
// =============================================================================

export class AdminNotificationDeliveryMapper {
  // ===========================================================================
  // API Response -> Frontend Model
  // ===========================================================================

  /**
   * Maps a backend delivery response into the frontend delivery model.
   */
  public static toModel(
    response: AdminNotificationDeliveryApiResponse,
  ): AdminNotificationDelivery {
    if (response === undefined || response === null) {
      throw new Error('Notification delivery response is required.');
    }

    return {
      // -----------------------------------------------------------------------
      // Identity
      // -----------------------------------------------------------------------

      publicId: response.publicId,

      // -----------------------------------------------------------------------
      // Delivery
      // -----------------------------------------------------------------------

      channel: response.channel,
      status: response.status,
      providerReference: response.providerReference,

      // -----------------------------------------------------------------------
      // Delivery Lifecycle
      // -----------------------------------------------------------------------

      sentAt: this.mapOptionalDate(response.sentAt),
      deliveredAt: this.mapOptionalDate(response.deliveredAt),
      failedAt: this.mapOptionalDate(response.failedAt),
      cancelledAt: this.mapOptionalDate(response.cancelledAt),
      failureReason: response.failureReason,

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
   * Maps a collection of backend delivery responses.
   */
  public static toModelList(
    responses: readonly AdminNotificationDeliveryApiResponse[],
  ): AdminNotificationDelivery[] {
    return responses.map((response) => this.toModel(response));
  }

  // ===========================================================================
  // Date Mapping
  // ===========================================================================

  /**
   * Converts a required backend date into an ISO string.
   */
  private static mapDate(
    value: AdminNotificationDeliveryDateValue,
  ): string {
    if (value instanceof Date) {
      return value.toISOString();
    }

    return value;
  }

  /**
   * Converts an optional backend date into an optional ISO string.
   */
  private static mapOptionalDate(
    value: AdminNotificationDeliveryDateValue | undefined,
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

export default AdminNotificationDeliveryMapper;
