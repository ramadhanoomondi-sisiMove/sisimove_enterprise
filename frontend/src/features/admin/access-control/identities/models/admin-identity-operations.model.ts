// -----------------------------------------------------------------------------
// Admin Identity — Operations Models
// -----------------------------------------------------------------------------

import type { AdminIdentity } from './admin-identity.model';

/**
 * Request body for:
 * PATCH /identities/:identityPublicId/email
 */
export interface AdminIdentityChangeEmailRequest {
  email: string;
}

/**
 * Request body for:
 * PATCH /identities/:identityPublicId/phone-number
 */
export interface AdminIdentityChangePhoneNumberRequest {
  phoneNumber: string;
}

/**
 * Identity lifecycle operations return the updated Identity response.
 *
 * Activation, suspension, and closure do not accept request bodies
 * in the current backend controller.
 */
export type AdminIdentityOperationResponse = AdminIdentity;

/**
 * Contact information changes also return the updated Identity response.
 */
export type AdminIdentityContactOperationResponse = AdminIdentity;