
import type {
  AdminRolePermission,
} from '@/features/admin/access-control/role-permissions/models';

import {
  Card,
} from '@/components/ui';

import {
  RolePermissionPermissionReference,
} from '../shared';

// =============================================================================
// Types
// =============================================================================

interface RolePermissionPermissionPanelProps {
  readonly rolePermission: AdminRolePermission;
}

// =============================================================================
// Role Permission Permission Panel
// =============================================================================

export function RolePermissionPermissionPanel({
  rolePermission,
}: RolePermissionPermissionPanelProps) {
  return (
    <Card padding="lg">
      <div className="space-y-5">
        <div>
          <h2 className="text-base font-semibold text-[var(--foreground)]">
            Assigned Permission
          </h2>

          <p className="mt-1 text-sm text-[var(--foreground-muted)]">
            The permission granted through this assignment.
          </p>
        </div>

        <div className="space-y-2">
          <p className="text-xs font-medium uppercase tracking-wide text-[var(--foreground-muted)]">
            Permission Public ID
          </p>

          <RolePermissionPermissionReference
            permissionPublicId={rolePermission.permissionPublicId}
          />
        </div>
      </div>
    </Card>
  );
}

export default RolePermissionPermissionPanel;
