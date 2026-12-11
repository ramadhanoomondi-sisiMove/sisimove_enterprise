
/* -----------------------------------------------------------------------------
 * SisiMove — Admin Notification Preference Model
 * -----------------------------------------------------------------------------
 *
 * Frontend model aligned with the backend
 * NotificationPreferenceResponseMapper.
 *
 * NotificationPreference is an independent aggregate root.
 *
 * -------------------------------------------------------------------------- */

/**
 * Notification preference response.
 *
 * Represents the complete notification preference state
 * belonging to a member.
 */
export interface AdminNotificationPreference {
  // ---------------------------------------------------------------------------
  // Identity
  // ---------------------------------------------------------------------------

  /** Public identifier of the notification preference aggregate. */
  publicId: string;

  /** Public identifier of the member who owns these preferences. */
  memberPublicId: string;

  // ---------------------------------------------------------------------------
  // Notification Preference State
  // ---------------------------------------------------------------------------

  /** Indicates whether Journey notifications are enabled. */
  journeyEnabled: boolean;

  /** Indicates whether Booking notifications are enabled. */
  bookingEnabled: boolean;

  /** Indicates whether Payment notifications are enabled. */
  paymentEnabled: boolean;

  /** Indicates whether Wallet notifications are enabled. */
  walletEnabled: boolean;

  /** Indicates whether Trust notifications are enabled. */
  trustEnabled: boolean;

  /** Indicates whether Verification notifications are enabled. */
  verificationEnabled: boolean;

  /** Indicates whether Message notifications are enabled. */
  messageEnabled: boolean;

  /** Indicates whether Support notifications are enabled. */
  supportEnabled: boolean;

  /** Indicates whether System notifications are enabled. */
  systemEnabled: boolean;

  // ---------------------------------------------------------------------------
  // Preference Summary
  // ---------------------------------------------------------------------------

  /** Indicates whether every notification category is enabled. */
  areAllEnabled: boolean;

  /** Indicates whether every notification category is disabled. */
  areAllDisabled: boolean;

  /** Indicates whether at least one notification category is enabled. */
  hasEnabledPreferences: boolean;

  /** Number of enabled notification categories. */
  enabledPreferenceCount: number;

  /** Number of disabled notification categories. */
  disabledPreferenceCount: number;

  // ---------------------------------------------------------------------------
  // Audit / Lifecycle
  // ---------------------------------------------------------------------------

  /** Timestamp at which the preference was created. */
  createdAt: string;

  /** Timestamp at which the preference was last updated. */
  updatedAt: string;
}
