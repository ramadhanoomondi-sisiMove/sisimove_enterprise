
/* -----------------------------------------------------------------------------
 * SisiMove — Admin Notification Preference Operations Models
 * -----------------------------------------------------------------------------
 *
 * Request models for Notification Preference aggregate operations.
 *
 * Aligned with the backend Notification Preferences HTTP Controller.
 *
 * -------------------------------------------------------------------------- */

// =============================================================================
// Create Notification Preference
// =============================================================================

/**
 * Request payload for creating notification preferences.
 *
 * The backend creates the preference aggregate using its own
 * entity-defined default preference state.
 *
 * The frontend must not supply or assume default category values.
 */
export interface AdminCreateNotificationPreferenceRequest {
  /** Public identifier of the member who owns these preferences. */
  memberPublicId: string;
}

// =============================================================================
// Update Notification Preference
// =============================================================================

/**
 * Request payload for updating notification preferences.
 *
 * Represents the complete desired preference state.
 *
 * All nine category values are required by the backend update command.
 */
export interface AdminUpdateNotificationPreferenceRequest {
  /** Enable or disable Journey notifications. */
  journeyEnabled: boolean;

  /** Enable or disable Booking notifications. */
  bookingEnabled: boolean;

  /** Enable or disable Payment notifications. */
  paymentEnabled: boolean;

  /** Enable or disable Wallet notifications. */
  walletEnabled: boolean;

  /** Enable or disable Trust notifications. */
  trustEnabled: boolean;

  /** Enable or disable Verification notifications. */
  verificationEnabled: boolean;

  /** Enable or disable Message notifications. */
  messageEnabled: boolean;

  /** Enable or disable Support notifications. */
  supportEnabled: boolean;

  /** Enable or disable System notifications. */
  systemEnabled: boolean;
}
