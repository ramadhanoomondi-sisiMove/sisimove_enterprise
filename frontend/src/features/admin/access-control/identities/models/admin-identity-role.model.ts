// -----------------------------------------------------------------------------
// Admin Identity — Role Assignment Model
// -----------------------------------------------------------------------------
// Represents an IdentityRole assignment owned by the Identity aggregate.
//
// This is NOT the Role aggregate.
// Role names, descriptions, and permissions are not part of this response.
// -----------------------------------------------------------------------------

export interface AdminIdentityRole {
  /** Public identifier of this role assignment. */
  publicId: string;

  /** Public identifier of the Identity owning this assignment. */
  identityPublicId: string;

  /** Public identifier of the assigned Role aggregate. */
  rolePublicId: string;

  /** Identity that assigned the role, when available. */
  assignedByPublicId?: string;

  /** Time at which the role was assigned. */
  assignedAt: string;

  /** Optional expiration timestamp. */
  expiresAt?: string;

  /** Time at which the assignment was revoked, when applicable. */
  revokedAt?: string;

  /** Identity that revoked the assignment, when available. */
  revokedByPublicId?: string;

  createdAt: string;
  updatedAt: string;
}