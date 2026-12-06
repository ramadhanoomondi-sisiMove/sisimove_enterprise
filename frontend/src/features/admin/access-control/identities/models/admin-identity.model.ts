// -----------------------------------------------------------------------------
// Admin Identity — Model
// -----------------------------------------------------------------------------

import type { AdminIdentityRole } from './admin-identity-role.model';
import type { AdminIdentityStatus } from './admin-identity.enums';

/**
 * REST representation of an Identity aggregate.
 *
 * Internal database identifiers are deliberately excluded.
 * Identity classification/type is not included because the backend
 * Identity aggregate does not currently define IdentityType.
 */
export interface AdminIdentity {
  /** Public identifier of the Identity. */
  publicId: string;

  email: string;

  phoneNumber: string;

  status: AdminIdentityStatus;

  /** Present when the Identity has been activated. */
  activatedAt?: string;

  /** Present when the Identity has been suspended. */
  suspendedAt?: string;

  /** Present when the Identity has been closed. */
  closedAt?: string;

  /** Role assignments owned by this Identity aggregate. */
  roles: AdminIdentityRole[];

  createdAt: string;

  updatedAt: string;
}