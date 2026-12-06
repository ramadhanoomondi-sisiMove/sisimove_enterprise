
import type { AdminPermission } from '../models';

export class AdminPermissionMapper {
  public static fromResponse(data: unknown): AdminPermission {
    const permission = data as AdminPermission;

    return {
      publicId: permission.publicId,

      code: permission.code,
      name: permission.name,
      resource: permission.resource,
      action: permission.action,
      ...(permission.description !== undefined
        ? { description: permission.description }
        : {}),

      isSystem: permission.isSystem,
      isActive: permission.isActive,
      canBeAssigned: permission.canBeAssigned,

      createdAt: permission.createdAt,
      updatedAt: permission.updatedAt,
    };
  }

  public static fromResponses(data: unknown[]): AdminPermission[] {
    return data.map((permission) =>
      this.fromResponse(permission),
    );
  }
}
