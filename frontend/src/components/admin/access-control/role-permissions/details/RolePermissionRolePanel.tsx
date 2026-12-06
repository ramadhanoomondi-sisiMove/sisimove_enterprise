
import type {
  AdminRolePermission,
} from '@/features/admin/access-control/role-permissions/models';

import {
  Card,
} from '@/components/ui';

import {
  RolePermissionRoleReference,
} from '../shared';

// =============================================================================
// Types
// =============================================================================

interface RolePermissionRolePanelProps {
  readonly rolePermission: AdminRolePermission;
}

// =============================================================================
// Role Permission Role Panel
// =============================================================================

export function RolePermissionRolePanel({
  rolePermission,
}: RolePermissionRolePanelProps) {
  return (
    <Card padding="lg">
      <div className="space-y-5">
        <div>
          <h2 className="text-base font-semibold text-[var(--foreground)]">
            Assigned Role
          </h2>

          <p className="mt-1 text-sm text-[var(--foreground-muted)]">
            The role receiving this permission assignment.
          </p>
        </div>

        <div className="space-y-2">
          <p className="text-xs font-medium uppercase tracking-wide text-[var(--foreground-muted)]">
            Role Public ID
          </p>

          <RolePermissionRoleReference
            rolePublicId={rolePermission.rolePublicId}
          />
        </div>
      </div>
    </Card>
  );
}

export default RolePermissionRolePanel;
