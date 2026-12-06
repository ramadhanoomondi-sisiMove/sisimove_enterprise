// -----------------------------------------------------------------------------
// Admin Identity — Mapper
// -----------------------------------------------------------------------------

import type { AdminIdentity } from '../models/admin-identity.model';

import { AdminIdentityRoleMapper } from './admin-identity-role.mapper';

/**
 * Maps an API Identity response into the frontend Identity model.
 */
export class AdminIdentityMapper {
  public static toModel(
    response: AdminIdentity,
  ): AdminIdentity {
    return {
      publicId: response.publicId,
      email: response.email,
      phoneNumber: response.phoneNumber,
      status: response.status,
      activatedAt: response.activatedAt,
      suspendedAt: response.suspendedAt,
      closedAt: response.closedAt,
      roles: AdminIdentityRoleMapper.toModels(response.roles ?? []),
      createdAt: response.createdAt,
      updatedAt: response.updatedAt,
    };
  }

  public static toModels(
    responses: readonly AdminIdentity[],
  ): AdminIdentity[] {
    return responses.map((response) => this.toModel(response));
  }
}

export default AdminIdentityMapper;