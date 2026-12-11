
/* -----------------------------------------------------------------------------
 * SisiMove — Admin Notification Preference Mapper
 * -----------------------------------------------------------------------------
 *
 * Maps backend NotificationPreferenceResponse objects into frontend
 * AdminNotificationPreference models.
 *
 * Preference summary values are supplied by the backend.
 * The frontend does not recalculate or override them.
 *
 * -------------------------------------------------------------------------- */

import type {
  AdminNotificationPreference,
} from '../models/admin-notification-preference.model';

// =============================================================================
// API Response Types
// =============================================================================

/**
 * Date values returned by the backend mapper.
 *
 * They become ISO strings after HTTP JSON serialization.
 */
export type AdminNotificationPreferenceDateValue = Date | string;

/**
 * Backend NotificationPreferenceResponse representation.
 */
export interface AdminNotificationPreferenceApiResponse
  extends Omit<
    AdminNotificationPreference,
    'createdAt' | 'updatedAt'
  > {
  createdAt: AdminNotificationPreferenceDateValue;
  updatedAt: AdminNotificationPreferenceDateValue;
}

// =============================================================================
// Mapper
// =============================================================================

export class AdminNotificationPreferenceMapper {
  // ===========================================================================
  // API Response -> Frontend Model
  // ===========================================================================

  /**
   * Maps a backend preference response into the frontend model.
   */
  public static toModel(
    response: AdminNotificationPreferenceApiResponse,
  ): AdminNotificationPreference {
    if (response === undefined || response === null) {
      throw new Error('Notification preference response is required.');
    }

    return {
      // -----------------------------------------------------------------------
      // Identity
      // -----------------------------------------------------------------------

      publicId: response.publicId,
      memberPublicId: response.memberPublicId,

      // -----------------------------------------------------------------------
      // Notification Preference State
      // -----------------------------------------------------------------------

      journeyEnabled: response.journeyEnabled,
      bookingEnabled: response.bookingEnabled,
      paymentEnabled: response.paymentEnabled,
      walletEnabled: response.walletEnabled,
      trustEnabled: response.trustEnabled,
      verificationEnabled: response.verificationEnabled,
      messageEnabled: response.messageEnabled,
      supportEnabled: response.supportEnabled,
      systemEnabled: response.systemEnabled,

      // -----------------------------------------------------------------------
      // Preference Summary
      // -----------------------------------------------------------------------

      areAllEnabled: response.areAllEnabled,
      areAllDisabled: response.areAllDisabled,
      hasEnabledPreferences: response.hasEnabledPreferences,
      enabledPreferenceCount: response.enabledPreferenceCount,
      disabledPreferenceCount: response.disabledPreferenceCount,

      // -----------------------------------------------------------------------
      // Audit / Lifecycle
      // -----------------------------------------------------------------------

      createdAt: this.mapDate(response.createdAt),
      updatedAt: this.mapDate(response.updatedAt),
    };
  }

  // ===========================================================================
  // Collection Mapping
  // ===========================================================================

  /**
   * Maps a collection of backend preference responses.
   */
  public static toModelList(
    responses: readonly AdminNotificationPreferenceApiResponse[],
  ): AdminNotificationPreference[] {
    return responses.map((response) => this.toModel(response));
  }

  // ===========================================================================
  // Date Mapping
  // ===========================================================================

  /**
   * Converts a backend date into an ISO string.
   */
  private static mapDate(
    value: AdminNotificationPreferenceDateValue,
  ): string {
    if (value instanceof Date) {
      return value.toISOString();
    }

    return value;
  }
}

// =============================================================================
// Default Export
// =============================================================================

export default AdminNotificationPreferenceMapper;
