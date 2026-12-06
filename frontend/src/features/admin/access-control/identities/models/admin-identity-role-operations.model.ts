// -----------------------------------------------------------------------------
// Admin Identity — Role Operations Models
// -----------------------------------------------------------------------------

import type { AdminIdentity } from './admin-identity.model';
import type { AdminIdentityRole } from './admin-identity-role.model';

/**
 * Request body for:
 * POST /identities/:identityPublicId/roles
 */
export interface AdminIdentityAssignRoleRequest {
  /** Public identifier of the existing Role aggregate. */
  rolePublicId: string;

  /** Optional business-effective expiration timestamp. */
  expiresAt?: string;
}

/**
 * Request body for:
 * PATCH /identities/:identityPublicId/roles/:rolePublicId/revoke
 */
export interface AdminIdentityRevokeRoleRequest {
  reason: string;
}

/**
 * Role assignment endpoint response.
 */
export type AdminIdentityAssignRoleResponse = AdminIdentityRole;

/**
 * Role revocation endpoint returns the updated Identity aggregate.
 */
export type AdminIdentityRevokeRoleResponse = AdminIdentity;