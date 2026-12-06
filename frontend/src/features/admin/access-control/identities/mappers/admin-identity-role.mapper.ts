// -----------------------------------------------------------------------------
// Admin Identity — Role Mapper
// -----------------------------------------------------------------------------

import type { AdminIdentityRole } from '../models/admin-identity-role.model';

/**
 * Maps an API role-assignment response into the frontend model.
 */
export class AdminIdentityRoleMapper {
  public static toModel(
    response: AdminIdentityRole,
  ): AdminIdentityRole {
    return {
      publicId: response.publicId,
      identityPublicId: response.identityPublicId,
      rolePublicId: response.rolePublicId,
      assignedByPublicId: response.assignedByPublicId,
      assignedAt: response.assignedAt,
      expiresAt: response.expiresAt,
      revokedAt: response.revokedAt,
      revokedByPublicId: response.revokedByPublicId,
      createdAt: response.createdAt,
      updatedAt: response.updatedAt,
    };
  }

  public static toModels(
    responses: readonly AdminIdentityRole[],
  ): AdminIdentityRole[] {
    return responses.map((response) => this.toModel(response));
  }
}

export default AdminIdentityRoleMapper;